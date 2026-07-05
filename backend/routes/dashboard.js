import express from 'express';
const router = express.Router();
import MealLog from '../models/MealLog.js';
import {  protect  } from '../middleware/auth.js';

// @route GET /api/dashboard
router.get('/', protect, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    // Get last 7 days
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      last7Days.push(d.toISOString().split('T')[0]);
    }

    const [todayLog, weekLogs] = await Promise.all([
      MealLog.findOne({ user: req.user._id, date: today }),
      MealLog.find({ user: req.user._id, date: { $in: last7Days } }).sort({ date: 1 }),
    ]);

    // Build weekly chart data
    const weeklyData = last7Days.map((date) => {
      const log = weekLogs.find((l) => l.date === date);
      return {
        date,
        day: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        calories: log ? log.summary.totalCalories : 0,
        protein: log ? log.summary.totalProtein : 0,
        carbs: log ? log.summary.totalCarbs : 0,
        fat: log ? log.summary.totalFat : 0,
      };
    });

    const avgCalories = weeklyData.reduce((s, d) => s + d.calories, 0) / 7;
    const streakDays = weeklyData.filter((d) => d.calories > 0).length;

    let formattedToday;
    if (todayLog) {
      const flatMeals = [];
      todayLog.meals.forEach(m => {
        m.items.forEach(item => {
          flatMeals.push({
            mealType: m.mealType,
            foodName: item.foodName,
            quantity: item.quantity,
            servingSize: item.servingSize,
            servingUnit: item.servingUnit,
            calories: item.calories,
          });
        });
      });
      formattedToday = {
        date: todayLog.date,
        summary: todayLog.summary,
        waterIntake: todayLog.waterIntake,
        meals: flatMeals,
      };
    } else {
      formattedToday = {
        date: today,
        summary: { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0, totalFiber: 0 },
        waterIntake: 0,
        meals: [],
      };
    }

    res.json({
      today: formattedToday,
      weeklyData,
      stats: {
        avgCalories: Math.round(avgCalories),
        streakDays,
        totalLogsThisWeek: weekLogs.length,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
