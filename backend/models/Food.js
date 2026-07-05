import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: 'Generic' },
    category: {
      type: String,
      enum: [
        'Fruits', 'Vegetables', 'Grains', 'Proteins', 'Dairy',
        'Fats & Oils', 'Beverages', 'Snacks', 'Sweets', 'Legumes',
        'Nuts & Seeds', 'Seafood', 'Poultry', 'Meat', 'Eggs', 'Other'
      ],
      default: 'Other',
    },
    servingSize: { type: Number, required: true, default: 100 },
    servingUnit: { type: String, default: 'g' },
    calories: { type: Number, required: true },
    nutrients: {
      protein: { type: Number, default: 0 },
      carbohydrates: { type: Number, default: 0 },
      fat: { type: Number, default: 0 },
      fiber: { type: Number, default: 0 },
      sugar: { type: Number, default: 0 },
      sodium: { type: Number, default: 0 },
      cholesterol: { type: Number, default: 0 },
      vitamins: {
        vitaminA: { type: Number, default: 0 },
        vitaminC: { type: Number, default: 0 },
        vitaminD: { type: Number, default: 0 },
        vitaminB12: { type: Number, default: 0 },
      },
      minerals: {
        calcium: { type: Number, default: 0 },
        iron: { type: Number, default: 0 },
        potassium: { type: Number, default: 0 },
        magnesium: { type: Number, default: 0 },
      },
    },
    image: { type: String, default: '' },
    isVerified: { type: Boolean, default: true },
    tags: [String],
  },
  { timestamps: true }
);

foodSchema.index({ name: 'text', brand: 'text', tags: 'text' });

export default mongoose.model('Food', foodSchema);
