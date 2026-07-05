import mongoose from 'mongoose';

const mealSuggestionSchema = new mongoose.Schema({
  mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
  description: { type: String, default: '' },
  foods: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Food' }],
});

const suggestionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    goal: { type: String, required: true },
    dailyCalorieTarget: { type: Number, required: true },
    macroTargets: {
      protein: { type: Number, required: true },
      carbs: { type: Number, required: true },
      fat: { type: Number, required: true },
      fiber: { type: Number, required: true },
    },
    suggestedFoods: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Food' }],
    recommendations: [String],
    mealSuggestions: [mealSuggestionSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Suggestion', suggestionSchema);
