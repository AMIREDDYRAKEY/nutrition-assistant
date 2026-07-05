import dotenv from 'dotenv';
dotenv.config({ path: '.env' });
import mongoose from 'mongoose';
import Food from '../models/Food.js';

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected for seeding...');
};

const foods = [
  // Fruits
  { name: 'Apple', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 52, nutrients: { protein: 0.3, carbohydrates: 13.8, fat: 0.2, fiber: 2.4, sugar: 10.4 }, tags: ['fruit', 'healthy', 'snack'] },
  { name: 'Banana', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 89, nutrients: { protein: 1.1, carbohydrates: 22.8, fat: 0.3, fiber: 2.6, sugar: 12.2 }, tags: ['fruit', 'potassium', 'energy'] },
  { name: 'Orange', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 47, nutrients: { protein: 0.9, carbohydrates: 11.8, fat: 0.1, fiber: 2.4, sugar: 9.4 }, tags: ['fruit', 'vitamin c', 'citrus'] },
  { name: 'Strawberry', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 32, nutrients: { protein: 0.7, carbohydrates: 7.7, fat: 0.3, fiber: 2.0, sugar: 4.9 }, tags: ['fruit', 'antioxidant'] },
  { name: 'Mango', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 60, nutrients: { protein: 0.8, carbohydrates: 15.0, fat: 0.4, fiber: 1.6, sugar: 13.7 }, tags: ['fruit', 'tropical'] },
  // Vegetables
  { name: 'Broccoli', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 34, nutrients: { protein: 2.8, carbohydrates: 6.6, fat: 0.4, fiber: 2.6, sugar: 1.7 }, tags: ['vegetable', 'fiber', 'vitamin c'] },
  { name: 'Spinach', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 23, nutrients: { protein: 2.9, carbohydrates: 3.6, fat: 0.4, fiber: 2.2, sugar: 0.4 }, tags: ['vegetable', 'iron', 'leafy green'] },
  { name: 'Carrot', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 41, nutrients: { protein: 0.9, carbohydrates: 9.6, fat: 0.2, fiber: 2.8, sugar: 4.7 }, tags: ['vegetable', 'beta-carotene', 'vitamin a'] },
  { name: 'Sweet Potato', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 86, nutrients: { protein: 1.6, carbohydrates: 20.1, fat: 0.1, fiber: 3.0, sugar: 4.2 }, tags: ['vegetable', 'complex carbs'] },
  { name: 'Tomato', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 18, nutrients: { protein: 0.9, carbohydrates: 3.9, fat: 0.2, fiber: 1.2, sugar: 2.6 }, tags: ['vegetable', 'lycopene'] },
  { name: 'Cucumber', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 15, nutrients: { protein: 0.7, carbohydrates: 3.6, fat: 0.1, fiber: 0.5, sugar: 1.7 }, tags: ['vegetable', 'hydration'] },
  { name: 'Bell Pepper', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 31, nutrients: { protein: 1.0, carbohydrates: 6.0, fat: 0.3, fiber: 2.1, sugar: 4.2 }, tags: ['vegetable', 'vitamin c'] },
  // Proteins
  { name: 'Chicken Breast', category: 'Poultry', servingSize: 100, servingUnit: 'g', calories: 165, nutrients: { protein: 31.0, carbohydrates: 0, fat: 3.6, fiber: 0, sugar: 0 }, tags: ['protein', 'lean meat', 'muscle'] },
  { name: 'Salmon', category: 'Seafood', servingSize: 100, servingUnit: 'g', calories: 208, nutrients: { protein: 20.4, carbohydrates: 0, fat: 13.4, fiber: 0, sugar: 0 }, tags: ['protein', 'omega-3', 'fish'] },
  { name: 'Tuna (Canned)', category: 'Seafood', servingSize: 100, servingUnit: 'g', calories: 116, nutrients: { protein: 25.5, carbohydrates: 0, fat: 0.8, fiber: 0, sugar: 0 }, tags: ['protein', 'fish', 'lean'] },
  { name: 'Beef (Lean)', category: 'Meat', servingSize: 100, servingUnit: 'g', calories: 250, nutrients: { protein: 26.1, carbohydrates: 0, fat: 15.4, fiber: 0, sugar: 0 }, tags: ['protein', 'red meat', 'iron'] },
  { name: 'Egg', category: 'Eggs', servingSize: 50, servingUnit: 'g', calories: 78, nutrients: { protein: 6.3, carbohydrates: 0.6, fat: 5.3, fiber: 0, sugar: 0.6 }, tags: ['protein', 'complete protein', 'breakfast'] },
  { name: 'Tofu', category: 'Proteins', servingSize: 100, servingUnit: 'g', calories: 76, nutrients: { protein: 8.0, carbohydrates: 1.9, fat: 4.8, fiber: 0.3, sugar: 0.5 }, tags: ['protein', 'vegan', 'plant-based'] },
  // Grains
  { name: 'Brown Rice', category: 'Grains', servingSize: 100, servingUnit: 'g', calories: 216, nutrients: { protein: 4.5, carbohydrates: 44.8, fat: 1.8, fiber: 3.5, sugar: 0.7 }, tags: ['grain', 'whole grain', 'carbs'] },
  { name: 'White Rice', category: 'Grains', servingSize: 100, servingUnit: 'g', calories: 206, nutrients: { protein: 4.3, carbohydrates: 44.5, fat: 0.4, fiber: 0.6, sugar: 0.1 }, tags: ['grain', 'carbs'] },
  { name: 'Oats', category: 'Grains', servingSize: 100, servingUnit: 'g', calories: 389, nutrients: { protein: 16.9, carbohydrates: 66.3, fat: 6.9, fiber: 10.6, sugar: 0.9 }, tags: ['grain', 'fiber', 'breakfast', 'whole grain'] },
  { name: 'Quinoa', category: 'Grains', servingSize: 100, servingUnit: 'g', calories: 368, nutrients: { protein: 14.1, carbohydrates: 64.2, fat: 6.1, fiber: 7.0, sugar: 0 }, tags: ['grain', 'complete protein', 'gluten-free'] },
  { name: 'Whole Wheat Bread', category: 'Grains', servingSize: 30, servingUnit: 'g', calories: 80, nutrients: { protein: 3.0, carbohydrates: 14.0, fat: 1.1, fiber: 2.0, sugar: 1.5 }, tags: ['grain', 'bread', 'fiber'] },
  { name: 'Pasta', category: 'Grains', servingSize: 100, servingUnit: 'g', calories: 371, nutrients: { protein: 13.0, carbohydrates: 74.7, fat: 1.5, fiber: 3.2, sugar: 0.6 }, tags: ['grain', 'carbs', 'energy'] },
  // Dairy
  { name: 'Greek Yogurt', category: 'Dairy', servingSize: 100, servingUnit: 'g', calories: 73, nutrients: { protein: 9.0, carbohydrates: 3.6, fat: 0.4, fiber: 0, sugar: 3.2 }, tags: ['dairy', 'probiotic', 'protein'] },
  { name: 'Milk (Whole)', category: 'Dairy', servingSize: 240, servingUnit: 'ml', calories: 149, nutrients: { protein: 8.0, carbohydrates: 11.7, fat: 8.0, fiber: 0, sugar: 11.7 }, tags: ['dairy', 'calcium', 'vitamin d'] },
  { name: 'Cheddar Cheese', category: 'Dairy', servingSize: 30, servingUnit: 'g', calories: 120, nutrients: { protein: 7.0, carbohydrates: 0.4, fat: 9.9, fiber: 0, sugar: 0.1 }, tags: ['dairy', 'calcium', 'fat'] },
  { name: 'Cottage Cheese', category: 'Dairy', servingSize: 100, servingUnit: 'g', calories: 98, nutrients: { protein: 11.1, carbohydrates: 3.4, fat: 4.3, fiber: 0, sugar: 2.7 }, tags: ['dairy', 'protein', 'low fat'] },
  // Legumes
  { name: 'Lentils', category: 'Legumes', servingSize: 100, servingUnit: 'g', calories: 353, nutrients: { protein: 25.8, carbohydrates: 60.1, fat: 1.1, fiber: 30.5, sugar: 0 }, tags: ['legume', 'protein', 'fiber', 'vegan'] },
  { name: 'Chickpeas', category: 'Legumes', servingSize: 100, servingUnit: 'g', calories: 364, nutrients: { protein: 19.3, carbohydrates: 60.7, fat: 6.0, fiber: 17.4, sugar: 10.7 }, tags: ['legume', 'protein', 'fiber'] },
  { name: 'Black Beans', category: 'Legumes', servingSize: 100, servingUnit: 'g', calories: 341, nutrients: { protein: 21.6, carbohydrates: 62.4, fat: 1.4, fiber: 15.5, sugar: 0 }, tags: ['legume', 'protein', 'fiber'] },
  // Nuts & Seeds
  { name: 'Almonds', category: 'Nuts & Seeds', servingSize: 30, servingUnit: 'g', calories: 164, nutrients: { protein: 6.0, carbohydrates: 6.1, fat: 14.2, fiber: 3.5, sugar: 1.2 }, tags: ['nuts', 'healthy fat', 'snack'] },
  { name: 'Walnuts', category: 'Nuts & Seeds', servingSize: 30, servingUnit: 'g', calories: 196, nutrients: { protein: 4.6, carbohydrates: 4.1, fat: 19.6, fiber: 2.0, sugar: 0.7 }, tags: ['nuts', 'omega-3', 'brain health'] },
  { name: 'Chia Seeds', category: 'Nuts & Seeds', servingSize: 28, servingUnit: 'g', calories: 138, nutrients: { protein: 4.7, carbohydrates: 12.3, fat: 8.7, fiber: 9.8, sugar: 0 }, tags: ['seeds', 'fiber', 'omega-3'] },
  { name: 'Peanut Butter', category: 'Nuts & Seeds', servingSize: 32, servingUnit: 'g', calories: 188, nutrients: { protein: 8.0, carbohydrates: 6.9, fat: 16.0, fiber: 1.9, sugar: 3.4 }, tags: ['nuts', 'protein', 'spread'] },
  // Fats & Oils
  { name: 'Olive Oil', category: 'Fats & Oils', servingSize: 14, servingUnit: 'g', calories: 124, nutrients: { protein: 0, carbohydrates: 0, fat: 14.0, fiber: 0, sugar: 0 }, tags: ['fat', 'healthy fat', 'mediterranean'] },
  { name: 'Avocado', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 160, nutrients: { protein: 2.0, carbohydrates: 8.5, fat: 14.7, fiber: 6.7, sugar: 0.7 }, tags: ['fruit', 'healthy fat', 'potassium'] },
  // Beverages
  { name: 'Green Tea', category: 'Beverages', servingSize: 240, servingUnit: 'ml', calories: 2, nutrients: { protein: 0, carbohydrates: 0, fat: 0, fiber: 0, sugar: 0 }, tags: ['beverage', 'antioxidant', 'caffeine'] },
  { name: 'Orange Juice', category: 'Beverages', servingSize: 240, servingUnit: 'ml', calories: 112, nutrients: { protein: 1.7, carbohydrates: 26.8, fat: 0.5, fiber: 0.5, sugar: 20.8 }, tags: ['beverage', 'vitamin c', 'juice'] },
  { name: 'Protein Shake', category: 'Beverages', servingSize: 300, servingUnit: 'ml', calories: 150, nutrients: { protein: 25.0, carbohydrates: 8.0, fat: 3.0, fiber: 1.0, sugar: 4.0 }, tags: ['beverage', 'protein', 'supplement'] },
  // Snacks & Sweets
  { name: 'Dark Chocolate', category: 'Sweets', servingSize: 30, servingUnit: 'g', calories: 170, nutrients: { protein: 2.5, carbohydrates: 13.0, fat: 12.1, fiber: 3.1, sugar: 6.8 }, tags: ['sweet', 'antioxidant', 'snack'] },
  { name: 'Rice Cakes', category: 'Snacks', servingSize: 18, servingUnit: 'g', calories: 70, nutrients: { protein: 1.4, carbohydrates: 14.5, fat: 0.7, fiber: 0.4, sugar: 0.1 }, tags: ['snack', 'light', 'low calorie'] },
  { name: 'Hummus', category: 'Snacks', servingSize: 30, servingUnit: 'g', calories: 70, nutrients: { protein: 2.0, carbohydrates: 6.0, fat: 4.5, fiber: 1.5, sugar: 0.3 }, tags: ['snack', 'dip', 'legume'] },
];

const seedFoods = async () => {
  await connectDB();
  await Food.deleteMany({});
  const created = await Food.insertMany(foods);
  console.log(`✅ Seeded ${created.length} food items`);
  process.exit(0);
};

seedFoods().catch((err) => { console.error(err); process.exit(1); });
