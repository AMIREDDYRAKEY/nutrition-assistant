import express from 'express';
const router = express.Router();
import MealPlan from '../models/MealPlan.js';
import { protect } from '../middleware/auth.js';

// Helper to transform database MealPlan to format expected by frontend MealPlanner.jsx
const transformPlanToFrontend = (plan) => {
  if (!plan) return null;
  const planObj = plan.toObject ? plan.toObject() : plan;
  const meals = [];
  
  if (planObj.days && Array.isArray(planObj.days)) {
    planObj.days.forEach((d) => {
      // Capitalize day names (e.g. 'monday' -> 'Monday') to match DAYS array in React
      const dayCapitalized = d.day.charAt(0).toUpperCase() + d.day.slice(1);
      if (d.meals && Array.isArray(d.meals)) {
        d.meals.forEach((m) => {
          // Capitalize meal types (e.g. 'breakfast' -> 'Breakfast') to match MEAL_TYPES in React
          const mealTypeCapitalized = m.mealType.charAt(0).toUpperCase() + m.mealType.slice(1);
          meals.push({
            day: dayCapitalized,
            meal_type: mealTypeCapitalized,
            foods: m.foods || [],
          });
        });
      }
    });
  }
  
  return {
    _id: planObj._id,
    user: planObj.user,
    name: planObj.name,
    weekStartDate: planObj.weekStartDate,
    meals: meals,
    isActive: planObj.isActive,
    goal: planObj.goal,
    notes: planObj.notes,
  };
};

// @route GET /api/mealplans
router.get('/', protect, async (req, res) => {
  try {
    const plans = await MealPlan.find({ user: req.user._id })
      .populate('days.meals.foods')
      .sort({ weekStartDate: -1 });
    res.json(plans.map(transformPlanToFrontend));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/mealplans/active
router.get('/active', protect, async (req, res) => {
  try {
    const plan = await MealPlan.findOne({ user: req.user._id, isActive: true })
      .populate('days.meals.foods');
    res.json(transformPlanToFrontend(plan));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route POST /api/mealplans
router.post('/', protect, async (req, res) => {
  try {
    const { name, week_offset, meals, goal, notes } = req.body;

    // Convert meals: [ { day: 'Monday', meal_type: 'Breakfast', foods: [...] } ]
    // to days: [ { day: 'monday', meals: [ { mealType: 'breakfast', foods: [...] } ] } ]
    const daysMap = {};
    if (meals && Array.isArray(meals)) {
      meals.forEach((m) => {
        const dayKey = m.day.toLowerCase();
        const mealTypeKey = m.meal_type.toLowerCase();
        if (!daysMap[dayKey]) {
          daysMap[dayKey] = { day: dayKey, meals: [] };
        }
        
        // Map food objects/ids
        const foodIds = m.foods.map((f) => f._id || f.id || f);
        const estCalories = m.foods.reduce((sum, f) => sum + (f.calories || f.nf_calories || 0), 0);
        
        daysMap[dayKey].meals.push({
          mealType: mealTypeKey,
          foods: foodIds,
          estimatedCalories: estCalories,
        });
      });
    }

    const daysArray = Object.values(daysMap);

    // Deactivate previous plans
    await MealPlan.updateMany({ user: req.user._id }, { isActive: false });

    // Calculate weekStartDate based on week_offset
    const getWeekStartDate = (offset = 0) => {
      const now = new Date();
      const dayOfWeek = now.getDay();
      const monday = new Date(now);
      monday.setDate(now.getDate() - ((dayOfWeek + 6) % 7) + offset * 7);
      return monday.toISOString().split('T')[0];
    };
    
    const weekStartDate = getWeekStartDate(week_offset || 0);

    const plan = await MealPlan.create({
      user: req.user._id,
      name: name || 'My Meal Plan',
      weekStartDate,
      days: daysArray,
      goal,
      notes,
      isActive: true,
    });

    // Populate foods before returning
    const populatedPlan = await MealPlan.findById(plan._id).populate('days.meals.foods');
    res.status(201).json(transformPlanToFrontend(populatedPlan));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route PUT /api/mealplans/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const plan = await MealPlan.findOne({ _id: req.params.id, user: req.user._id });
    if (!plan) return res.status(404).json({ message: 'Meal plan not found' });

    Object.assign(plan, req.body);
    await plan.save();
    
    const populatedPlan = await MealPlan.findById(plan._id).populate('days.meals.foods');
    res.json(transformPlanToFrontend(populatedPlan));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route DELETE /api/mealplans/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    await MealPlan.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Meal plan deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
