import express from 'express';
const router = express.Router();
import { getSuggestions, generateSuggestions } from '../controllers/SuggestedController.js';
import { protect } from '../middleware/auth.js';

router.route('/')
  .get(protect, getSuggestions);

router.route('/generate')
  .post(protect, generateSuggestions);

export default router;
