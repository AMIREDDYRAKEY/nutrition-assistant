import mongoose from 'mongoose';

const mealSlotSchema = new mongoose.Schema({
  mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
  foods: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Food' }],
  foodNames: [String],
  notes: { type: String, default: '' },
  estimatedCalories: { type: Number, default: 0 },
});

const dayPlanSchema = new mongoose.Schema({
  day: { type: String, enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
  meals: [mealSlotSchema],
  totalCalories: { type: Number, default: 0 },
});

const mealPlanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, default: 'My Meal Plan' },
    weekStartDate: { type: String, required: true }, // YYYY-MM-DD of Monday
    days: [dayPlanSchema],
    isActive: { type: Boolean, default: true },
    goal: { type: String },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('MealPlan', mealPlanSchema);
