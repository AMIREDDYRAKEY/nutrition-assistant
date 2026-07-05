import mongoose from 'mongoose';

const mealItemSchema = new mongoose.Schema({
  food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
  foodName: { type: String },
  quantity: { type: Number, required: true, default: 1 },
  servingSize: { type: Number, default: 100 },
  servingUnit: { type: String, default: 'g' },
  calories: { type: Number, default: 0 },
  nutrients: {
    protein: { type: Number, default: 0 },
    carbohydrates: { type: Number, default: 0 },
    fat: { type: Number, default: 0 },
    fiber: { type: Number, default: 0 },
    sugar: { type: Number, default: 0 },
  },
});

const mealSchema = new mongoose.Schema({
  mealType: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snack', 'pre_workout', 'post_workout'],
    required: true,
  },
  items: [mealItemSchema],
  notes: { type: String, default: '' },
  time: { type: String, default: '' },
});

const mealLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true }, // YYYY-MM-DD format
    meals: [mealSchema],
    waterIntake: { type: Number, default: 0 }, // in ml
    summary: {
      totalCalories: { type: Number, default: 0 },
      totalProtein: { type: Number, default: 0 },
      totalCarbs: { type: Number, default: 0 },
      totalFat: { type: Number, default: 0 },
      totalFiber: { type: Number, default: 0 },
    },
    mood: { type: String, enum: ['great', 'good', 'okay', 'bad', 'terrible'], default: 'good' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

// Auto-calculate summary before saving
mealLogSchema.pre('save', function (next) {
  let totalCalories = 0, totalProtein = 0, totalCarbs = 0, totalFat = 0, totalFiber = 0;

  this.meals.forEach((meal) => {
    meal.items.forEach((item) => {
      totalCalories += item.calories || 0;
      totalProtein += item.nutrients.protein || 0;
      totalCarbs += item.nutrients.carbohydrates || 0;
      totalFat += item.nutrients.fat || 0;
      totalFiber += item.nutrients.fiber || 0;
    });
  });

  this.summary = { totalCalories, totalProtein, totalCarbs, totalFat, totalFiber };
  next();
});

export default mongoose.model('MealLog', mealLogSchema);
