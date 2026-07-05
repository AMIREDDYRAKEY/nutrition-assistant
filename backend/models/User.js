import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    age: { type: Number },
    gender: { type: String, enum: ['male', 'female', 'other'] },
    weight: { type: Number }, // in kg
    height: { type: Number }, // in cm
    activityLevel: {
      type: String,
      enum: ['sedentary', 'light', 'moderate', 'active', 'very_active'],
      default: 'moderate',
    },
    goal: {
      type: String,
      enum: ['lose_weight', 'maintain_weight', 'gain_weight', 'build_muscle', 'improve_health'],
      default: 'maintain_weight',
    },
    dietaryRestrictions: [
      {
        type: String,
        enum: ['vegetarian', 'vegan', 'gluten_free', 'dairy_free', 'nut_free', 'halal', 'kosher', 'keto', 'paleo'],
      },
    ],
    dailyCalorieTarget: { type: Number, default: 2000 },
    macroTargets: {
      protein: { type: Number, default: 150 }, // grams
      carbs: { type: Number, default: 250 },   // grams
      fat: { type: Number, default: 65 },      // grams
      fiber: { type: Number, default: 25 },    // grams
    },
    avatar: { type: String, default: '' },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);
