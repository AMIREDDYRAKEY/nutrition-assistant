import mongoose from 'mongoose';
import Food from '../models/Food.js';

const SEED_FOODS = [
  // Fruits
  { name: 'Apple', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 52, nutrients: { protein: 0.3, carbohydrates: 13.8, fat: 0.2, fiber: 2.4, sugar: 10.4 }, tags: ['fruit', 'healthy', 'snack'] },
  { name: 'Banana', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 89, nutrients: { protein: 1.1, carbohydrates: 22.8, fat: 0.3, fiber: 2.6, sugar: 12.2 }, tags: ['fruit', 'potassium', 'energy'] },
  { name: 'Orange', category: 'Fruits', servingSize: 100, servingUnit: 'g', calories: 47, nutrients: { protein: 0.9, carbohydrates: 11.8, fat: 0.1, fiber: 2.4, sugar: 9.4 }, tags: ['fruit', 'vitamin c', 'citrus'] },
  // Vegetables
  { name: 'Broccoli', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 34, nutrients: { protein: 2.8, carbohydrates: 6.6, fat: 0.4, fiber: 2.6, sugar: 1.7 }, tags: ['vegetable', 'fiber', 'vitamin c'] },
  { name: 'Spinach', category: 'Vegetables', servingSize: 100, servingUnit: 'g', calories: 23, nutrients: { protein: 2.9, carbohydrates: 3.6, fat: 0.4, fiber: 2.2, sugar: 0.4 }, tags: ['vegetable', 'iron', 'leafy green'] },
  // Proteins
  { name: 'Chicken Breast', category: 'Poultry', servingSize: 100, servingUnit: 'g', calories: 165, nutrients: { protein: 31.0, carbohydrates: 0, fat: 3.6, fiber: 0, sugar: 0 }, tags: ['protein', 'lean meat', 'muscle'] },
  { name: 'Salmon', category: 'Seafood', servingSize: 100, servingUnit: 'g', calories: 208, nutrients: { protein: 20.4, carbohydrates: 0, fat: 13.4, fiber: 0, sugar: 0 }, tags: ['protein', 'omega-3', 'fish'] },
  { name: 'Egg', category: 'Eggs', servingSize: 50, servingUnit: 'g', calories: 78, nutrients: { protein: 6.3, carbohydrates: 0.6, fat: 5.3, fiber: 0, sugar: 0.6 }, tags: ['protein', 'complete protein', 'breakfast'] },
  // Grains
  { name: 'Brown Rice', category: 'Grains', servingSize: 100, servingUnit: 'g', calories: 216, nutrients: { protein: 4.5, carbohydrates: 44.8, fat: 1.8, fiber: 3.5, sugar: 0.7 }, tags: ['grain', 'whole grain', 'carbs'] },
  { name: 'Oats', category: 'Grains', servingSize: 100, servingUnit: 'g', calories: 389, nutrients: { protein: 16.9, carbohydrates: 66.3, fat: 6.9, fiber: 10.6, sugar: 0.9 }, tags: ['grain', 'fiber', 'breakfast', 'whole grain'] },
  // Dairy
  { name: 'Greek Yogurt', category: 'Dairy', servingSize: 100, servingUnit: 'g', calories: 73, nutrients: { protein: 9.0, carbohydrates: 3.6, fat: 0.4, fiber: 0, sugar: 3.2 }, tags: ['dairy', 'probiotic', 'protein'] },
  { name: 'Milk (Whole)', category: 'Dairy', servingSize: 240, servingUnit: 'ml', calories: 149, nutrients: { protein: 8.0, carbohydrates: 11.7, fat: 8.0, fiber: 0, sugar: 11.7 }, tags: ['dairy', 'calcium', 'vitamin d'] },
  // Legumes
  { name: 'Lentils', category: 'Legumes', servingSize: 100, servingUnit: 'g', calories: 353, nutrients: { protein: 25.8, carbohydrates: 60.1, fat: 1.1, fiber: 30.5, sugar: 0 }, tags: ['legume', 'protein', 'fiber', 'vegan'] },
  // Nuts & Seeds
  { name: 'Almonds', category: 'Nuts & Seeds', servingSize: 30, servingUnit: 'g', calories: 164, nutrients: { protein: 6.0, carbohydrates: 6.1, fat: 14.2, fiber: 3.5, sugar: 1.2 }, tags: ['nuts', 'healthy fat', 'snack'] },
  // Fats & Oils
  { name: 'Olive Oil', category: 'Fats & Oils', servingSize: 14, servingUnit: 'g', calories: 124, nutrients: { protein: 0, carbohydrates: 0, fat: 14.0, fiber: 0, sugar: 0 }, tags: ['fat', 'healthy fat', 'mediterranean'] }
];

const connectDB = async () => {
  try {
    // Try Atlas first, fall back to in-memory if DNS fails
    const atlasUri = process.env.MONGO_URI;
    
    if (atlasUri) {
      try {
        await mongoose.connect(atlasUri, { serverSelectionTimeoutMS: 5000 });
        console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
      } catch (atlasErr) {
        console.warn(`⚠️  Atlas connection failed (${atlasErr.message}), falling back to in-memory DB...`);
        await startInMemory();
        return;
      }
    } else {
      await startInMemory();
      return;
    }

    await seedIfEmpty();
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

const startInMemory = async () => {
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  await mongoose.connect(uri);
  console.log(`✅ MongoDB Connected to In-Memory Server`);
  await seedIfEmpty();
};

const seedIfEmpty = async () => {
  try {
    const count = await Food.countDocuments();
    if (count === 0) {
      console.log('🌱 Seeding database with default foods...');
      await Food.insertMany(SEED_FOODS);
      console.log(`✅ Seeded ${SEED_FOODS.length} food items`);
    }
  } catch (err) {
    console.warn('⚠️  Seeding skipped:', err.message);
  }
};

export default connectDB;
