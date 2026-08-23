import express from 'express';
const router = express.Router();
import Food from '../models/Food.js';
import {  protect  } from '../middleware/auth.js';

// @route GET /api/foods
router.get('/', async (req, res) => {
  try {
    const { search, category, limit = 20, page = 1 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }
    if (category) query.category = category;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Food.countDocuments(query);
    const foods = await Food.find(query).limit(parseInt(limit)).skip(skip).sort({ name: 1 });

    res.json({ foods, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/foods/categories/list  (must be BEFORE /:id)
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Food.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/foods/:id
router.get('/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route POST /api/foods (admin/seed use)
router.post('/', protect, async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
