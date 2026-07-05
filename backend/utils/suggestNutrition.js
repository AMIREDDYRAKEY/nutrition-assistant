import Food from '../models/Food.js';

/**
 * Generates a personalized nutrition suggestion based on user profile metrics.
 * @param {Object} user - User Mongoose document
 * @returns {Promise<Object>} The suggestion details
 */
export const suggestNutrition = async (user) => {
  const { age, gender, weight, height, activityLevel, goal, dietaryRestrictions = [] } = user;

  // 1. Calculate BMR & Recommended Daily Calories (Mifflin-St Jeor)
  let bmr = 0;
  if (weight && height && age) {
    if (gender === 'female') {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    }
  } else {
    // Sane fallback BMR
    bmr = gender === 'female' ? 1400 : 1800;
  }

  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  const multiplier = activityMultipliers[activityLevel] || 1.55;
  let calories = Math.round(bmr * multiplier);

  // Adjust calories based on goal
  if (goal === 'lose_weight') {
    calories = Math.max(1200, calories - 500); // 500 kcal deficit
  } else if (goal === 'gain_weight' || goal === 'build_muscle') {
    calories = calories + 300; // 300 kcal surplus
  }

  // 2. Determine Optimal Macro Splits (in grams)
  // Protein: 4 kcal/g, Carbs: 4 kcal/g, Fat: 9 kcal/g, Fiber: standard
  let pPct = 0.30, cPct = 0.40, fPct = 0.30, fiber = 25;

  if (goal === 'build_muscle') {
    pPct = 0.35; // 35% Protein
    cPct = 0.40; // 40% Carbs
    fPct = 0.25; // 25% Fat
    fiber = 30;
  } else if (goal === 'lose_weight') {
    pPct = 0.35; // 35% Protein
    cPct = 0.35; // 35% Carbs
    fPct = 0.30; // 30% Fat
    fiber = 35;  // Higher fiber for satiety
  } else if (goal === 'gain_weight') {
    pPct = 0.25; // 25% Protein
    cPct = 0.50; // 50% Carbs
    fPct = 0.25; // 25% Fat
    fiber = 25;
  }

  const protein = Math.round((calories * pPct) / 4);
  const carbs = Math.round((calories * cPct) / 4);
  const fat = Math.round((calories * fPct) / 9);

  // 3. Fetch Recommended Foods from Database matching dietary restrictions and goal
  // Build DB query
  const foodQuery = {};
  
  // Apply dietary restrictions: map restriction to categories or use simple exclusion
  // Note: Seeded foods have categories like 'Fruits', 'Vegetables', 'Grains', 'Proteins', 'Dairy', 'Snacks'
  // and dietary restrictions like 'vegan', 'vegetarian', 'gluten_free', etc.
  // Let's filter by checking food category suitability or dietary tags if they exist.
  // Since seeded foods are standard whole foods:
  if (dietaryRestrictions.length > 0) {
    // If user is vegan, exclude 'Dairy', 'Poultry', 'Meat', 'Seafood', 'Eggs'
    if (dietaryRestrictions.includes('vegan')) {
      foodQuery.category = { $nin: ['Dairy', 'Poultry', 'Meat', 'Seafood', 'Eggs'] };
    } else if (dietaryRestrictions.includes('vegetarian')) {
      foodQuery.category = { $nin: ['Poultry', 'Meat', 'Seafood'] };
    }
  }

  const allMatchingFoods = await Food.find(foodQuery);

  // Filter and sort foods by goal suitability
  let suggestedFoods = [];
  if (goal === 'build_muscle') {
    // Sort by highest protein
    suggestedFoods = [...allMatchingFoods]
      .sort((a, b) => (b.nutrients?.protein || 0) - (a.nutrients?.protein || 0))
      .slice(0, 8);
  } else if (goal === 'lose_weight') {
    // Sort by lowest calorie density / high fiber
    suggestedFoods = [...allMatchingFoods]
      .sort((a, b) => {
        const calDiff = (a.calories / (a.servingSize || 100)) - (b.calories / (b.servingSize || 100));
        return calDiff;
      })
      .slice(0, 8);
  } else if (goal === 'gain_weight') {
    // Sort by highest calorie density
    suggestedFoods = [...allMatchingFoods]
      .sort((a, b) => (b.calories / (b.servingSize || 100)) - (a.calories / (a.servingSize || 100)))
      .slice(0, 8);
  } else {
    // General high quality mix
    suggestedFoods = allMatchingFoods.slice(0, 8);
  }

  // 4. Generate Recommendations (custom tips)
  const recommendations = [];
  if (goal === 'lose_weight') {
    recommendations.push('🥗 Focus on filling 50% of your plate with non-starchy vegetables.');
    recommendations.push('💧 Drink a full glass of water 15 minutes before every meal to boost satiety.');
    recommendations.push('🏃 Incorporate 150 minutes of moderate cardio per week to support calorie deficit.');
    recommendations.push('🍏 Prioritize high-fiber fruits (berries, apples) to keep hunger cravings at bay.');
  } else if (goal === 'build_muscle') {
    recommendations.push('🍗 Consume 25-30g of high-quality protein every 3-4 hours.');
    recommendations.push('💪 Prioritize pre- and post-workout protein + carb snacks to fuel recovery.');
    recommendations.push('🥚 Eggs, Greek yogurt, chicken breast, and lean fish are excellent daily staples.');
    recommendations.push('💤 Ensure 8 hours of deep sleep to maximize muscle synthesis.');
  } else if (goal === 'gain_weight') {
    recommendations.push('🥜 Add calorie-dense toppings like nuts, seeds, and avocado to your meals.');
    recommendations.push('🥤 Drink smoothies with oats, peanut butter, and protein powder for liquid calories.');
    recommendations.push('🍚 Eat 3 large meals and 2 substantial snacks per day; do not skip meals.');
    recommendations.push('🥑 Cook with healthy oils (olive oil, coconut oil) to easily boost calorie density.');
  } else {
    recommendations.push('🥗 Consume a colorful variety of fruits and vegetables daily for micronutrient diversity.');
    recommendations.push('🌾 Opt for whole grains (brown rice, quinoa, oats) over refined carbs.');
    recommendations.push('💧 Aim for 2.5L to 3L of clean water intake daily.');
    recommendations.push('🐟 Keep dietary fats balanced with oily fish, seeds, and olive oil.');
  }

  // 5. Formulate Meal Suggestions
  const mealSuggestions = [
    {
      mealType: 'breakfast',
      description: goal === 'build_muscle' 
        ? 'High protein scrambled eggs or egg whites with whole-wheat toast.' 
        : goal === 'lose_weight' 
        ? 'Oatmeal loaded with chia seeds and mixed berries for high fiber.' 
        : 'Whole grain toast with sliced avocado and poached eggs.',
      foods: suggestedFoods.filter(f => f.category === 'Grains' || f.category === 'Eggs' || f.category === 'Fruits').slice(0, 2).map(f => f._id)
    },
    {
      mealType: 'lunch',
      description: goal === 'build_muscle' 
        ? 'Grilled chicken breast with quinoa and steamed broccoli.' 
        : goal === 'lose_weight' 
        ? 'Massive mixed green salad with lean turkey breast and vinaigrette.' 
        : 'Brown rice with roasted salmon and mixed vegetables.',
      foods: suggestedFoods.filter(f => f.category === 'Proteins' || f.category === 'Vegetables' || f.category === 'Grains').slice(0, 2).map(f => f._id)
    },
    {
      mealType: 'dinner',
      description: goal === 'build_muscle' 
        ? 'Baked fish or steak with roasted sweet potato and asparagus.' 
        : goal === 'lose_weight' 
        ? 'Tofu or chicken stir-fry with cauliflower rice and high-fiber veggies.' 
        : 'Lean beef sirloin or lentils with sweet potato and zucchini.',
      foods: suggestedFoods.filter(f => f.category === 'Proteins' || f.category === 'Vegetables').slice(0, 2).map(f => f._id)
    },
    {
      mealType: 'snack',
      description: goal === 'gain_weight' 
        ? 'A handful of mixed almonds, walnuts, and dried dates.' 
        : goal === 'build_muscle' 
        ? 'Greek yogurt or a scoop of whey protein with half a banana.' 
        : 'Sliced cucumber and bell peppers with hummus or a small apple.',
      foods: suggestedFoods.filter(f => f.category === 'Snacks' || f.category === 'Fruits' || f.category === 'Dairy').slice(0, 2).map(f => f._id)
    }
  ];

  return {
    goal,
    dailyCalorieTarget: calories,
    macroTargets: { protein, carbs, fat, fiber },
    suggestedFoods: suggestedFoods.map(f => f._id),
    recommendations,
    mealSuggestions
  };
};
