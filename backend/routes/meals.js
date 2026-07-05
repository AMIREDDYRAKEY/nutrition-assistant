import express from 'express';
const router = express.Router();
import MealLog from '../models/MealLog.js';
import Food from '../models/Food.js';
import { protect } from '../middleware/auth.js';

// Helper to transform database MealLog to format expected by frontend MealLog.jsx
const transformLogToFrontend = (log) => {
  if (!log) return null;
  const logObj = log.toObject ? log.toObject() : log;
  
  const mealsObj = {
    breakfast: [],
    lunch: [],
    dinner: [],
    snack: [],
  };
  
  if (logObj.meals && Array.isArray(logObj.meals)) {
    logObj.meals.forEach((meal) => {
      const type = meal.mealType;
      if (mealsObj[type]) {
        // Flatten nutrients to match frontend expectations (item.protein, item.carbs, etc.)
        mealsObj[type] = meal.items.map((item) => ({
          _id: item._id,
          food: item.food,
          foodName: item.foodName,
          quantity: item.quantity,
          servingSize: item.servingSize,
          servingUnit: item.servingUnit,
          calories: item.calories,
          protein: item.nutrients?.protein || 0,
          carbs: item.nutrients?.carbohydrates || 0,
          fat: item.nutrients?.fat || 0,
          fiber: item.nutrients?.fiber || 0,
          sugar: item.nutrients?.sugar || 0,
        }));
      }
    });
  }
  
  return {
    _id: logObj._id,
    user: logObj.user,
    date: logObj.date,
    meals: mealsObj,
    water: logObj.waterIntake, // frontend expects data.water
    mood: logObj.mood,
    summary: logObj.summary,
  };
};

// @route GET /api/meals?date=YYYY-MM-DD
router.get('/', protect, async (req, res) => {
  try {
    const { date, startDate, endDate } = req.query;
    let query = { user: req.user._id };

    if (date) {
      query.date = date;
      const log = await MealLog.findOne(query).populate('meals.items.food', 'name category image');
      return res.json(transformLogToFrontend(log));
    } else if (startDate && endDate) {
      query.date = { $gte: startDate, $lte: endDate };
    }

    const logs = await MealLog.find(query).populate('meals.items.food', 'name category image').sort({ date: -1 });
    res.json(logs.map(transformLogToFrontend));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route POST /api/meals — create or update log for a date
router.post('/', protect, async (req, res) => {
  try {
    const { date, mealType, notes, mood } = req.body;

    // Handle both single-item requests (frontend MealLog.jsx format) and batch-item requests
    let items = req.body.items;
    if (!items && (req.body.foodId || req.body.food)) {
      items = [{
        food: req.body.foodId || req.body.food,
        quantity: req.body.quantity || 1,
        servingSize: req.body.servingSize,
      }];
    }

    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ message: 'No food items specified' });
    }

    // Calculate calories/macros for each item
    const processedItems = await Promise.all(
      items.map(async (item) => {
        const food = await Food.findById(item.food);
        if (!food) return item;

        const quantity = item.quantity || 1;
        const servingSize = item.servingSize || food.servingSize;
        const ratio = (quantity * servingSize) / food.servingSize;

        return {
          food: food._id,
          foodName: food.name,
          quantity: quantity,
          servingSize: servingSize,
          servingUnit: food.servingUnit,
          calories: Math.round(food.calories * ratio),
          nutrients: {
            protein: Math.round(food.nutrients.protein * ratio * 10) / 10,
            carbohydrates: Math.round(food.nutrients.carbohydrates * ratio * 10) / 10,
            fat: Math.round(food.nutrients.fat * ratio * 10) / 10,
            fiber: Math.round(food.nutrients.fiber * ratio * 10) / 10,
            sugar: Math.round(food.nutrients.sugar * ratio * 10) / 10,
          },
        };
      })
    );

    let log = await MealLog.findOne({ user: req.user._id, date });

    if (log) {
      // Add to existing meal or create new meal
      const existingMeal = log.meals.find((m) => m.mealType === mealType);
      if (existingMeal) {
        existingMeal.items.push(...processedItems);
      } else {
        log.meals.push({ mealType, items: processedItems, time: req.body.time || '' });
      }
      if (req.body.waterIntake !== undefined) log.waterIntake = req.body.waterIntake;
      if (notes) log.notes = notes;
      if (mood) log.mood = mood;
    } else {
      log = new MealLog({
        user: req.user._id,
        date,
        meals: [{ mealType, items: processedItems, time: req.body.time || '' }],
        waterIntake: req.body.waterIntake || 0,
        notes: notes || '',
        mood: mood || 'good',
      });
    }

    await log.save();
    res.status(201).json(transformLogToFrontend(log));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route DELETE /api/meals/item/:itemId
router.delete('/item/:itemId', protect, async (req, res) => {
  try {
    const log = await MealLog.findOne({ "meals.items._id": req.params.itemId, user: req.user._id });
    if (!log) return res.status(404).json({ message: 'Log not found containing this item' });

    log.meals.forEach((meal) => {
      meal.items = meal.items.filter((i) => i._id.toString() !== req.params.itemId);
    });

    // Remove empty meals if wanted, but preserving schema validation
    log.meals = log.meals.filter((m) => m.items.length > 0);

    await log.save();
    res.json(transformLogToFrontend(log));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route POST /api/meals/water
router.post('/water', protect, async (req, res) => {
  try {
    const { date, water } = req.body;
    let log = await MealLog.findOne({ user: req.user._id, date });
    if (!log) {
      log = new MealLog({
        user: req.user._id,
        date,
        waterIntake: water,
        meals: [],
      });
    } else {
      log.waterIntake = water;
    }
    await log.save();
    res.json(transformLogToFrontend(log));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
