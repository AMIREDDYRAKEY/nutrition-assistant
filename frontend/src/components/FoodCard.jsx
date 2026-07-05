import { Zap, Beef, Wheat, Droplets } from 'lucide-react';

const CATEGORY_COLORS = {
  'Fruits': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  'Vegetables': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'Grains': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  'Proteins': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Dairy': 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  'Poultry': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'Seafood': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
  'Meat': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'Legumes': 'bg-lime-100 text-lime-700 dark:bg-lime-900/30 dark:text-lime-400',
  'Nuts & Seeds': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'Snacks': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  'Beverages': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  'Sweets': 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  'Fats & Oils': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'Eggs': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
};

const FoodCard = ({ food, onAdd, compact = false }) => {
  const categoryColor = CATEGORY_COLORS[food.category] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';

  if (compact) {
    return (
      <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-slate-700/50 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
        <div className="min-w-0 flex-1">
          <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{food.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{food.calories} kcal / {food.servingSize}{food.servingUnit}</p>
        </div>
        <div className="flex items-center gap-2 ml-2">
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColor}`}>{food.category}</span>
          {onAdd && (
            <button onClick={() => onAdd(food)} className="btn-primary text-xs py-1 px-3">Add</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card-hover group animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-gray-900 dark:text-white truncate">{food.name}</h3>
          {food.brand && food.brand !== 'Generic' && (
            <p className="text-xs text-gray-400 dark:text-gray-500">{food.brand}</p>
          )}
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ml-2 ${categoryColor}`}>
          {food.category}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="text-center p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
          <div className="flex items-center justify-center mb-1">
            <Zap className="w-3 h-3 text-orange-500" />
          </div>
          <p className="text-sm font-bold text-orange-600 dark:text-orange-400">{food.calories}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">kcal</p>
        </div>
        <div className="text-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-center justify-center mb-1">
            <Beef className="w-3 h-3 text-blue-500" />
          </div>
          <p className="text-sm font-bold text-blue-600 dark:text-blue-400">{food.nutrients?.protein || 0}g</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Protein</p>
        </div>
        <div className="text-center p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
          <div className="flex items-center justify-center mb-1">
            <Wheat className="w-3 h-3 text-amber-500" />
          </div>
          <p className="text-sm font-bold text-amber-600 dark:text-amber-400">{food.nutrients?.carbohydrates || 0}g</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Carbs</p>
        </div>
        <div className="text-center p-2 bg-rose-50 dark:bg-rose-900/20 rounded-lg">
          <div className="flex items-center justify-center mb-1">
            <Droplets className="w-3 h-3 text-rose-500" />
          </div>
          <p className="text-sm font-bold text-rose-600 dark:text-rose-400">{food.nutrients?.fat || 0}g</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Fat</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Per {food.servingSize}{food.servingUnit}
        </p>
        {onAdd && (
          <button
            onClick={() => onAdd(food)}
            className="btn-primary text-sm py-1.5 px-4"
          >
            + Add to Log
          </button>
        )}
      </div>
    </div>
  );
};

export default FoodCard;
