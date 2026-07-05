import Suggestion from '../models/Suggestion.js';
import User from '../models/User.js';
import { suggestNutrition } from '../utils/suggestNutrition.js';

// @desc    Get active suggestions for the user
// @route   GET /api/suggestions
// @access  Private
export const getSuggestions = async (req, res) => {
  try {
    let suggestion = await Suggestion.findOne({ user: req.user._id })
      .populate('suggestedFoods')
      .populate('mealSuggestions.foods');

    // If no suggestion exists yet, generate the initial one!
    if (!suggestion) {
      const user = await User.findById(req.user._id);
      if (!user) return res.status(404).json({ message: 'User not found' });

      const suggestionData = await suggestNutrition(user);
      suggestion = await Suggestion.create({
        user: req.user._id,
        ...suggestionData,
      });

      // Populate after creation
      suggestion = await Suggestion.findById(suggestion._id)
        .populate('suggestedFoods')
        .populate('mealSuggestions.foods');
    }

    res.json(suggestion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Regenerate nutrition suggestions based on latest profile metrics
// @route   POST /api/suggestions/generate
// @access  Private
export const generateSuggestions = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const suggestionData = await suggestNutrition(user);

    // Delete any old suggestions
    await Suggestion.deleteMany({ user: req.user._id });

    // Create the new suggestion
    const suggestion = await Suggestion.create({
      user: req.user._id,
      ...suggestionData,
    });

    const populatedSuggestion = await Suggestion.findById(suggestion._id)
      .populate('suggestedFoods')
      .populate('mealSuggestions.foods');

    res.status(201).json(populatedSuggestion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
