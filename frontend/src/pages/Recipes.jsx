import { useState } from 'react';
import { Clock, Users, ChefHat, Star, Heart, BookOpen, Filter, Search } from 'lucide-react';

const recipes = [
  {
    id: 1,
    name: 'Greek Yogurt Parfait',
    category: 'Breakfast',
    image: '🥣',
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    calories: 320,
    difficulty: 'Easy',
    rating: 4.8,
    tags: ['high-protein', 'no-cook', 'quick'],
    description: 'A creamy layered parfait with Greek yogurt, fresh berries, and crunchy granola — perfect for a nutritious start to your day.',
    ingredients: [
      { name: 'Greek yogurt (plain, non-fat)', amount: '1 cup' },
      { name: 'Mixed berries (strawberries, blueberries)', amount: '½ cup' },
      { name: 'Granola', amount: '¼ cup' },
      { name: 'Honey', amount: '1 tbsp' },
      { name: 'Chia seeds', amount: '1 tsp' },
    ],
    instructions: [
      'Spoon half the Greek yogurt into a glass or bowl.',
      'Add a layer of mixed berries on top.',
      'Sprinkle half the granola over the berries.',
      'Repeat layers with remaining yogurt, berries, and granola.',
      'Drizzle honey over the top and sprinkle chia seeds.',
      'Serve immediately or refrigerate up to 2 hours.',
    ],
    nutrients: { protein: '22g', carbs: '45g', fat: '4g', fiber: '5g' },
  },
  {
    id: 2,
    name: 'Grilled Chicken Salad',
    category: 'Lunch',
    image: '🥗',
    prepTime: 10,
    cookTime: 10,
    servings: 2,
    calories: 380,
    difficulty: 'Easy',
    rating: 4.6,
    tags: ['high-protein', 'low-carb', 'gluten-free'],
    description: 'A vibrant salad with juicy grilled chicken, crisp greens, cherry tomatoes, cucumber, and a zesty lemon vinaigrette.',
    ingredients: [
      { name: 'Chicken breast', amount: '200g' },
      { name: 'Mixed salad greens', amount: '3 cups' },
      { name: 'Cherry tomatoes', amount: '½ cup' },
      { name: 'Cucumber, sliced', amount: '1 medium' },
      { name: 'Red onion, thinly sliced', amount: '¼' },
      { name: 'Olive oil', amount: '2 tbsp' },
      { name: 'Lemon juice', amount: '2 tbsp' },
      { name: 'Dijon mustard', amount: '1 tsp' },
      { name: 'Salt & pepper', amount: 'to taste' },
    ],
    instructions: [
      'Season chicken breast with salt, pepper, and a drizzle of olive oil.',
      'Grill chicken on medium-high heat for 5 minutes each side until cooked through.',
      'Let chicken rest 5 minutes, then slice into strips.',
      'Whisk together olive oil, lemon juice, Dijon mustard, salt and pepper for the dressing.',
      'Arrange greens, tomatoes, cucumber, and red onion in a large bowl.',
      'Top with sliced chicken and drizzle dressing over everything.',
    ],
    nutrients: { protein: '38g', carbs: '12g', fat: '14g', fiber: '4g' },
  },
  {
    id: 3,
    name: 'Salmon with Quinoa',
    category: 'Dinner',
    image: '🐟',
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    calories: 520,
    difficulty: 'Medium',
    rating: 4.9,
    tags: ['omega-3', 'high-protein', 'gluten-free'],
    description: 'Pan-seared salmon fillets served over fluffy quinoa with steamed broccoli and a lemon-herb sauce — a powerhouse dinner.',
    ingredients: [
      { name: 'Salmon fillets', amount: '2 (150g each)' },
      { name: 'Quinoa (dry)', amount: '½ cup' },
      { name: 'Broccoli florets', amount: '1 cup' },
      { name: 'Garlic cloves, minced', amount: '2' },
      { name: 'Olive oil', amount: '1 tbsp' },
      { name: 'Lemon', amount: '1' },
      { name: 'Fresh dill or parsley', amount: '2 tbsp' },
      { name: 'Salt & pepper', amount: 'to taste' },
    ],
    instructions: [
      'Rinse quinoa and cook in 1 cup water for 15 minutes until fluffy.',
      'Steam broccoli florets for 4–5 minutes until tender.',
      'Pat salmon dry and season with salt, pepper, and lemon zest.',
      'Heat olive oil in a skillet over medium-high heat.',
      'Sear salmon skin-side up for 4 minutes, flip and cook 3 more minutes.',
      'Sauté garlic in the same pan for 1 minute.',
      'Serve salmon over quinoa and broccoli, topped with garlic and fresh herbs.',
    ],
    nutrients: { protein: '46g', carbs: '38g', fat: '18g', fiber: '6g' },
  },
  {
    id: 4,
    name: 'Overnight Oats',
    category: 'Breakfast',
    image: '🌾',
    prepTime: 10,
    cookTime: 0,
    servings: 1,
    calories: 350,
    difficulty: 'Easy',
    rating: 4.7,
    tags: ['meal-prep', 'fiber-rich', 'no-cook'],
    description: 'Creamy oats soaked overnight in almond milk with banana, peanut butter, and a sprinkle of cinnamon — ready when you wake up.',
    ingredients: [
      { name: 'Rolled oats', amount: '½ cup' },
      { name: 'Almond milk (unsweetened)', amount: '½ cup' },
      { name: 'Banana, sliced', amount: '1 small' },
      { name: 'Peanut butter', amount: '1 tbsp' },
      { name: 'Chia seeds', amount: '1 tbsp' },
      { name: 'Maple syrup', amount: '1 tsp' },
      { name: 'Cinnamon', amount: '¼ tsp' },
    ],
    instructions: [
      'Combine oats, almond milk, chia seeds, and maple syrup in a jar or container.',
      'Stir well to ensure everything is mixed.',
      'Seal and refrigerate overnight (at least 6 hours).',
      'In the morning, top with banana slices, peanut butter, and cinnamon.',
      'Add more almond milk if you prefer a thinner consistency.',
      'Enjoy cold straight from the jar.',
    ],
    nutrients: { protein: '12g', carbs: '58g', fat: '9g', fiber: '8g' },
  },
  {
    id: 5,
    name: 'Chickpea Buddha Bowl',
    category: 'Lunch',
    image: '🥙',
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    calories: 480,
    difficulty: 'Easy',
    rating: 4.7,
    tags: ['vegan', 'plant-based', 'high-fiber'],
    description: 'A nourishing bowl loaded with roasted chickpeas, brown rice, avocado, cucumber, and a creamy tahini drizzle.',
    ingredients: [
      { name: 'Canned chickpeas, drained', amount: '1 can (400g)' },
      { name: 'Brown rice (cooked)', amount: '1 cup' },
      { name: 'Avocado, sliced', amount: '1' },
      { name: 'Cucumber, diced', amount: '½' },
      { name: 'Cherry tomatoes', amount: '½ cup' },
      { name: 'Baby spinach', amount: '1 cup' },
      { name: 'Tahini', amount: '2 tbsp' },
      { name: 'Lemon juice', amount: '1 tbsp' },
      { name: 'Garlic powder, paprika, cumin', amount: '½ tsp each' },
    ],
    instructions: [
      'Preheat oven to 200°C (400°F). Pat chickpeas dry.',
      'Toss chickpeas with olive oil, paprika, cumin, garlic powder, salt.',
      'Roast for 20–25 minutes until crispy.',
      'Whisk tahini with lemon juice, a pinch of garlic, and 2 tbsp water for dressing.',
      'Arrange brown rice, spinach, cucumber, tomatoes, and avocado in bowls.',
      'Top with roasted chickpeas and drizzle tahini dressing generously.',
    ],
    nutrients: { protein: '18g', carbs: '68g', fat: '16g', fiber: '14g' },
  },
  {
    id: 6,
    name: 'Turkey & Veggie Stir Fry',
    category: 'Dinner',
    image: '🥘',
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    calories: 410,
    difficulty: 'Medium',
    rating: 4.5,
    tags: ['high-protein', 'low-fat', 'quick'],
    description: 'Lean ground turkey sautéed with colorful bell peppers, zucchini, and snap peas in a savory ginger-soy sauce.',
    ingredients: [
      { name: 'Ground turkey (lean)', amount: '300g' },
      { name: 'Bell peppers (mixed), sliced', amount: '2' },
      { name: 'Zucchini, sliced', amount: '1' },
      { name: 'Snap peas', amount: '1 cup' },
      { name: 'Soy sauce (low-sodium)', amount: '3 tbsp' },
      { name: 'Fresh ginger, grated', amount: '1 tsp' },
      { name: 'Garlic cloves, minced', amount: '2' },
      { name: 'Sesame oil', amount: '1 tsp' },
      { name: 'Cornstarch', amount: '1 tsp' },
    ],
    instructions: [
      'Mix soy sauce, ginger, cornstarch, and sesame oil in a small bowl.',
      'Cook ground turkey in a hot wok or skillet, breaking it apart, until browned.',
      'Remove turkey and set aside. Add garlic to the pan.',
      'Stir-fry bell peppers and zucchini for 3 minutes.',
      'Add snap peas and cook another 2 minutes.',
      'Return turkey to pan, pour sauce over, toss to coat, and cook 1 minute more.',
    ],
    nutrients: { protein: '40g', carbs: '20g', fat: '12g', fiber: '5g' },
  },
  {
    id: 7,
    name: 'Avocado Toast with Egg',
    category: 'Breakfast',
    image: '🥑',
    prepTime: 5,
    cookTime: 5,
    servings: 1,
    calories: 290,
    difficulty: 'Easy',
    rating: 4.6,
    tags: ['healthy-fats', 'quick', 'vegetarian'],
    description: 'Creamy smashed avocado on whole-grain toast topped with a perfectly poached egg, chili flakes, and fresh herbs.',
    ingredients: [
      { name: 'Whole-grain bread', amount: '1 slice' },
      { name: 'Ripe avocado', amount: '½' },
      { name: 'Egg', amount: '1 large' },
      { name: 'Lemon juice', amount: '1 tsp' },
      { name: 'Red chili flakes', amount: 'a pinch' },
      { name: 'Salt & black pepper', amount: 'to taste' },
      { name: 'Fresh chives or parsley', amount: '1 tsp' },
    ],
    instructions: [
      'Toast bread until golden and crisp.',
      'Mash avocado with lemon juice, salt, and pepper in a small bowl.',
      'Bring a small saucepan of water to a gentle simmer; add a splash of vinegar.',
      'Crack egg into a cup, swirl the water, and slide egg in. Poach for 3 minutes.',
      'Spread avocado mixture over toast.',
      'Top with poached egg, chili flakes, and fresh herbs.',
    ],
    nutrients: { protein: '12g', carbs: '24g', fat: '18g', fiber: '7g' },
  },
  {
    id: 8,
    name: 'Green Protein Smoothie',
    category: 'Smoothie',
    image: '🥤',
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    calories: 220,
    difficulty: 'Easy',
    rating: 4.4,
    tags: ['vegan', 'quick', 'post-workout'],
    description: 'A vibrant green smoothie blending spinach, banana, protein powder, and almond milk for a refreshing, energising boost.',
    ingredients: [
      { name: 'Fresh baby spinach', amount: '1 cup' },
      { name: 'Frozen banana', amount: '1 medium' },
      { name: 'Vanilla protein powder', amount: '1 scoop (30g)' },
      { name: 'Almond milk (unsweetened)', amount: '1 cup' },
      { name: 'Frozen mango chunks', amount: '¼ cup' },
      { name: 'Flax seeds', amount: '1 tsp' },
    ],
    instructions: [
      'Add almond milk to the blender first.',
      'Add spinach and blend until smooth.',
      'Add frozen banana, mango, protein powder, and flax seeds.',
      'Blend on high for 45–60 seconds until creamy.',
      'Add a few ice cubes for a thicker, colder texture if desired.',
      'Pour into a glass and consume immediately for best results.',
    ],
    nutrients: { protein: '26g', carbs: '32g', fat: '3g', fiber: '4g' },
  },
  {
    id: 9,
    name: 'Lentil Soup',
    category: 'Dinner',
    image: '🍲',
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    calories: 380,
    difficulty: 'Easy',
    rating: 4.8,
    tags: ['vegan', 'high-fiber', 'meal-prep'],
    description: 'A hearty and warming red lentil soup with cumin, turmeric, tomatoes, and spinach — simple, satisfying, and packed with nutrients.',
    ingredients: [
      { name: 'Red lentils (dry)', amount: '1 cup' },
      { name: 'Onion, diced', amount: '1 large' },
      { name: 'Garlic cloves, minced', amount: '3' },
      { name: 'Canned diced tomatoes', amount: '1 can (400g)' },
      { name: 'Baby spinach', amount: '2 cups' },
      { name: 'Vegetable broth', amount: '4 cups' },
      { name: 'Cumin, turmeric, paprika', amount: '1 tsp each' },
      { name: 'Olive oil', amount: '1 tbsp' },
      { name: 'Lemon juice', amount: '2 tbsp' },
    ],
    instructions: [
      'Heat olive oil in a large pot over medium heat. Sauté onion for 5 minutes.',
      'Add garlic and spices; cook 1 minute until fragrant.',
      'Rinse lentils and add to pot with diced tomatoes and vegetable broth.',
      'Bring to a boil, then reduce heat and simmer for 20 minutes until lentils are soft.',
      'Stir in baby spinach and cook 2–3 minutes until wilted.',
      'Finish with lemon juice, adjust seasoning, and serve with crusty bread.',
    ],
    nutrients: { protein: '18g', carbs: '60g', fat: '5g', fiber: '16g' },
  },
];

const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Smoothie'];

const difficultyColors = {
  Easy: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  Hard: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

const categoryColors = {
  Breakfast: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  Lunch: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  Dinner: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  Snack: 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
  Smoothie: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
};

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={12}
          className={
            star <= Math.round(rating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'text-gray-300 dark:text-gray-600'
          }
        />
      ))}
      <span className="text-xs text-gray-500 dark:text-gray-400 ml-0.5">{rating}</span>
    </div>
  );
}

function RecipeCard({ recipe, liked, onLike, onClick }) {
  return (
    <div
      className="card-hover bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden cursor-pointer border border-gray-100 dark:border-gray-700 flex flex-col"
      onClick={() => onClick(recipe)}
    >
      {/* Emoji header */}
      <div className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center h-36 text-6xl select-none">
        {recipe.image}
      </div>

      <div className="p-4 flex flex-col flex-1">
        {/* Top row: category badge + like */}
        <div className="flex items-center justify-between mb-2">
          <span className={`badge text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColors[recipe.category] || 'bg-gray-100 text-gray-700'}`}>
            {recipe.category}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); onLike(recipe.id); }}
            className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Like recipe"
          >
            <Heart
              size={18}
              className={liked ? 'fill-red-500 text-red-500' : 'text-gray-400 dark:text-gray-500'}
            />
          </button>
        </div>

        {/* Name */}
        <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight mb-1">
          {recipe.name}
        </h3>

        {/* Description */}
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3 line-clamp-2 flex-1">
          {recipe.description}
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-1 mb-3">
          <div className="flex flex-col items-center bg-gray-50 dark:bg-gray-700 rounded-lg py-1.5">
            <Clock size={12} className="text-green-500 mb-0.5" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">{recipe.prepTime + recipe.cookTime}m</span>
            <span className="text-[10px] text-gray-400">total</span>
          </div>
          <div className="flex flex-col items-center bg-gray-50 dark:bg-gray-700 rounded-lg py-1.5">
            <Users size={12} className="text-green-500 mb-0.5" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">{recipe.servings}</span>
            <span className="text-[10px] text-gray-400">servings</span>
          </div>
          <div className="flex flex-col items-center bg-gray-50 dark:bg-gray-700 rounded-lg py-1.5">
            <ChefHat size={12} className="text-green-500 mb-0.5" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">{recipe.calories}</span>
            <span className="text-[10px] text-gray-400">cal</span>
          </div>
        </div>

        {/* Rating + difficulty */}
        <div className="flex items-center justify-between mb-3">
          <StarRating rating={recipe.rating} />
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${difficultyColors[recipe.difficulty]}`}>
            {recipe.difficulty}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {recipe.tags.map((tag) => (
            <span key={tag} className="text-[10px] bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded-full border border-green-100 dark:border-green-800">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecipeModal({ recipe, liked, onLike, onClose }) {
  if (!recipe) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="bg-gradient-to-br from-green-100 to-teal-100 dark:from-gray-700 dark:to-gray-600 p-8 text-center rounded-t-3xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-2xl leading-none"
          >
            ×
          </button>
          <div className="text-7xl mb-3">{recipe.image}</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{recipe.name}</h2>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className={`badge text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[recipe.category] || ''}`}>
              {recipe.category}
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${difficultyColors[recipe.difficulty]}`}>
              {recipe.difficulty}
            </span>
            <StarRating rating={recipe.rating} />
          </div>
        </div>

        <div className="p-6">
          {/* Quick stats */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Prep Time', value: `${recipe.prepTime}m`, icon: <Clock size={16} className="text-green-500" /> },
              { label: 'Cook Time', value: `${recipe.cookTime}m`, icon: <Clock size={16} className="text-blue-500" /> },
              { label: 'Servings', value: recipe.servings, icon: <Users size={16} className="text-purple-500" /> },
              { label: 'Calories', value: recipe.calories, icon: <ChefHat size={16} className="text-orange-500" /> },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center bg-gray-50 dark:bg-gray-700 rounded-xl p-3">
                {stat.icon}
                <span className="text-base font-bold text-gray-900 dark:text-white mt-1">{stat.value}</span>
                <span className="text-[10px] text-gray-400">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{recipe.description}</p>

          {/* Nutrition */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Nutrition Breakdown</h3>
            <div className="grid grid-cols-4 gap-2">
              {Object.entries(recipe.nutrients).map(([key, value]) => (
                <div key={key} className="bg-gradient-to-b from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 rounded-xl p-3 text-center border border-green-100 dark:border-green-800">
                  <div className="text-lg font-bold text-green-600 dark:text-green-400">{value}</div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 capitalize">{key}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Ingredients */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Ingredients</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-2">
                  <span className="text-sm text-gray-700 dark:text-gray-200">{ing.name}</span>
                  <span className="text-sm font-semibold text-green-600 dark:text-green-400">{ing.amount}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Instructions</h3>
            <ol className="space-y-3">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex-shrink-0 w-7 h-7 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {i + 1}
                  </span>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed pt-0.5">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {recipe.tags.map((tag) => (
              <span key={tag} className="text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-full border border-green-100 dark:border-green-800">
                #{tag}
              </span>
            ))}
          </div>

          {/* Like button */}
          <button
            onClick={() => onLike(recipe.id)}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all ${
              liked
                ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400'
            }`}
          >
            <Heart size={18} className={liked ? 'fill-red-500 text-red-500' : ''} />
            {liked ? 'Saved to Favourites' : 'Save to Favourites'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Recipes() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedRecipes, setLikedRecipes] = useState(new Set());
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const toggleLike = (id) => {
    setLikedRecipes((prev) => {
      const updated = new Set(prev);
      if (updated.has(id)) updated.delete(id);
      else updated.add(id);
      return updated;
    });
  };

  const filtered = recipes.filter((r) => {
    const matchCategory = activeCategory === 'All' || r.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.tags.some((t) => t.includes(q));
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-12">
      {/* Page header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-500 px-6 py-10 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen size={28} />
            <h1 className="text-3xl font-bold">Recipe Collection</h1>
          </div>
          <p className="text-green-100 text-sm">
            Explore {recipes.length} hand-picked, nutritionist-approved recipes for every meal of the day.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
        {/* Search bar */}
        <div className="relative mb-5">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search recipes, ingredients, or tags…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
          />
        </div>

        {/* Category filter tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
          <Filter size={16} className="text-gray-400 flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Showing <span className="font-semibold text-gray-700 dark:text-gray-200">{filtered.length}</span> recipe{filtered.length !== 1 ? 's' : ''}
          {activeCategory !== 'All' && ` in ${activeCategory}`}
          {searchQuery && ` for "${searchQuery}"`}
        </p>

        {/* Recipe grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                liked={likedRecipes.has(recipe.id)}
                onLike={toggleLike}
                onClick={setSelectedRecipe}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">No recipes found.</p>
            <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {/* Detail modal */}
      <RecipeModal
        recipe={selectedRecipe}
        liked={selectedRecipe ? likedRecipes.has(selectedRecipe.id) : false}
        onLike={toggleLike}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}
