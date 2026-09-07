import express from 'express';
const router = express.Router();
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import {  protect  } from '../middleware/auth.js';

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'nutriguide_jwt_secret_key_2026', { expiresIn: '30d' });

// @route POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, age, gender, weight, height, goal, activityLevel } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const userExists = await User.findOne({ email: cleanEmail });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    // Calculate default calorie target based on basic info
    let dailyCalorieTarget = 2000;
    if (weight && height && age && gender) {
      let bmr;
      if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
      }
      const activityMultipliers = {
        sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9
      };
      const multiplier = activityMultipliers[activityLevel] || 1.55;
      dailyCalorieTarget = Math.round(bmr * multiplier);
    }

    const user = await User.create({
      name,
      email: cleanEmail,
      password,
      age,
      gender,
      weight,
      height,
      goal,
      activityLevel,
      dailyCalorieTarget,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      age: user.age,
      gender: user.gender,
      weight: user.weight,
      height: user.height,
      activityLevel: user.activityLevel,
      goal: user.goal,
      dailyCalorieTarget: user.dailyCalorieTarget,
      macroTargets: user.macroTargets,
      dietaryRestrictions: user.dietaryRestrictions,
      avatar: user.avatar,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: cleanEmail });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        gender: user.gender,
        weight: user.weight,
        height: user.height,
        activityLevel: user.activityLevel,
        goal: user.goal,
        dailyCalorieTarget: user.dailyCalorieTarget,
        macroTargets: user.macroTargets,
        dietaryRestrictions: user.dietaryRestrictions,
        avatar: user.avatar,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/auth/profile
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route PUT /api/auth/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const fields = ['name', 'age', 'gender', 'weight', 'height', 'activityLevel', 'goal',
      'dietaryRestrictions', 'dailyCalorieTarget', 'macroTargets', 'avatar'];
    fields.forEach((f) => { if (req.body[f] !== undefined) user[f] = req.body[f]; });

    if (req.body.password) user.password = req.body.password;

    const updatedUser = await user.save();
    res.json({ ...updatedUser.toObject(), password: undefined, token: generateToken(updatedUser._id) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
