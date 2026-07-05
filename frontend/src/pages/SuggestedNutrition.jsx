import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getSuggestions, generateSuggestions, addMealLog } from '../services/api';
import toast from 'react-hot-toast';
import {
  Sparkles,
  TrendingUp,
  Target,
  Activity,
  Plus,
  Check,
  Coffee,
  Sun,
  Moon,
  Apple,
  RefreshCw,
  Flame,
  Utensils,
  BookOpen
} from 'lucide-react';
import MacroProgressBar from '../components/MacroProgressBar';

const MEAL_ICONS = {
  breakfast: Coffee,
  lunch: Sun,
  dinner: Moon,
  snack: Apple,
};

const MEAL_COLORS = {
  breakfast: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
  lunch: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
  dinner: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
  snack: 'text-pink-500 bg-pink-500/10 border-pink-500/20',
};

const GOAL_LABELS = {
  lose_weight: 'Weight Loss 📉',
  maintain_weight: 'Weight Maintenance ⚖️',
  gain_weight: 'Weight Gain 📈',
  build_muscle: 'Muscle Building 💪',
  improve_health: 'General Health 🌿',
};

export default function SuggestedNutrition() {
  const { user } = useAuth();
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [loggingFoodId, setLoggingFoodId] = useState(null);

  const fetchSuggestion = async () => {
    try {
      setLoading(true);
      const data = await getSuggestions();
      setSuggestion(data);
    } catch (err) {
      toast.error('Failed to load nutrition suggestions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestion();
  }, []);

  const handleRegenerate = async () => {
    try {
      setRegenerating(true);
      const data = await generateSuggestions();
      setSuggestion(data);
      toast.success('Generated new recommendations based on your latest profile!');
    } catch (err) {
      toast.error('Failed to generate suggestions');
    } finally {
      setRegenerating(false);
    }
  };

  const handleLogFood = async (food, mealType) => {
    setLoggingFoodId(food._id);
    try {
      await addMealLog({
        foodId: food._id,
        foodName: food.name,
        quantity: 1,
        servingSize: food.servingSize || 100,
        mealType: mealType,
        date: new Date().toISOString().split('T')[0],
      });
      toast.success(`Logged ${food.name} to today's ${mealType}!`);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to log food');
    } finally {
      setLoggingFoodId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 p-6 space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-16 bg-slate-800/60 rounded-xl w-1/3" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-48 bg-slate-800/60 rounded-xl md:col-span-2" />
            <div className="h-48 bg-slate-800/60 rounded-xl" />
          </div>
          <div className="h-96 bg-slate-800/60 rounded-xl" />
        </div>
      </div>
    );
  }

  const {
    goal = 'maintain_weight',
    dailyCalorieTarget = 2000,
    macroTargets = { protein: 150, carbs: 250, fat: 65, fiber: 25 },
    suggestedFoods = [],
    recommendations = [],
    mealSuggestions = [],
  } = suggestion || {};

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* ── Header ──────────────────────────────────────────────────────────── */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Sparkles className="text-emerald-400 animate-pulse" />
              <span className="gradient-text">Suggested Nutrition</span>
            </h1>
            <p className="text-slate-400 mt-1">
              Personalized eating plans & target suggestions tailored to your goals.
            </p>
          </div>
          <button
            onClick={handleRegenerate}
            disabled={regenerating}
            className="btn-primary flex items-center gap-2 self-start sm:self-auto"
          >
            <RefreshCw size={16} className={regenerating ? 'animate-spin' : ''} />
            {regenerating ? 'Regenerating…' : 'Sync & Recalculate'}
          </button>
        </header>

        {/* ── Summary & Macros ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Daily Calorie Goal */}
          <div className="card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Suggested Goal</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
                  {GOAL_LABELS[goal] || goal}
                </span>
              </div>
              <h2 className="text-sm font-medium text-slate-400">Suggested Daily Calories</h2>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-4xl font-extrabold text-white">{dailyCalorieTarget}</span>
                <span className="text-sm text-slate-400">kcal/day</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed">
              Calculated based on your age, weight, height, BMR, activity level, and targets.
            </p>
          </div>

          {/* Macro Targets */}
          <div className="card p-6 md:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Activity size={16} className="text-indigo-400" />
              Suggested Daily Macros
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <MacroProgressBar
                label="Protein"
                current={macroTargets.protein}
                target={macroTargets.protein}
                unit="g"
                color="bg-rose-500"
              />
              <MacroProgressBar
                label="Carbs"
                current={macroTargets.carbs}
                target={macroTargets.carbs}
                unit="g"
                color="bg-amber-500"
              />
              <MacroProgressBar
                label="Fat"
                current={macroTargets.fat}
                target={macroTargets.fat}
                unit="g"
                color="bg-cyan-500"
              />
              <MacroProgressBar
                label="Fiber"
                current={macroTargets.fiber}
                target={macroTargets.fiber}
                unit="g"
                color="bg-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* ── Meal Suggestions & Specific Foods ─────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Meal Suggestions Slots */}
          <div className="card p-6 lg:col-span-2 space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Utensils size={16} className="text-indigo-400" />
              Suggested Meal Structure
            </h3>
            <div className="space-y-4">
              {mealSuggestions.map((meal, index) => {
                const Icon = MEAL_ICONS[meal.mealType] || Utensils;
                return (
                  <div key={index} className="border border-slate-800/80 rounded-xl p-4 bg-slate-900/40">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-lg ${MEAL_COLORS[meal.mealType]}`}>
                        <Icon size={18} />
                      </div>
                      <span className="font-semibold text-white capitalize">{meal.mealType}</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed mb-4 pl-1">
                      {meal.description}
                    </p>
                    {meal.foods && meal.foods.length > 0 && (
                      <div className="border-t border-slate-800 pt-3">
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Recommended ingredients:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {meal.foods.map((food) => (
                            <div key={food._id} className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800/40 text-xs">
                              <div>
                                <span className="font-medium text-slate-200">{food.name}</span>
                                <span className="block text-[10px] text-slate-500 mt-0.5">
                                  {food.calories} kcal &bull; P: {food.nutrients?.protein}g
                                </span>
                              </div>
                              <button
                                onClick={() => handleLogFood(food, meal.mealType)}
                                disabled={loggingFoodId === food._id}
                                className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 disabled:opacity-40"
                              >
                                {loggingFoodId === food._id ? (
                                  <span className="w-3 h-3 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                                ) : (
                                  <Plus size={12} />
                                )}
                                Log
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Goal Guidelines & High Quality Foods list */}
          <div className="space-y-6">
            {/* Recommendations */}
            <div className="card p-6 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <BookOpen size={16} className="text-emerald-400" />
                Goal Guidelines
              </h3>
              <ul className="space-y-3">
                {recommendations.map((rec, i) => (
                  <li key={i} className="text-sm text-slate-300 leading-relaxed flex items-start gap-2">
                    <span className="text-emerald-400 flex-shrink-0 mt-0.5">&bull;</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* General Food Recommendations */}
            <div className="card p-6 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Flame size={16} className="text-orange-400" />
                Target Food Staples
              </h3>
              <div className="space-y-2">
                {suggestedFoods.map((food) => (
                  <div key={food._id} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/40">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200">{food.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {food.servingSize}{food.servingUnit} &bull; {food.calories} kcal
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-semibold text-emerald-400">{food.nutrients?.protein}g Prot</span>
                      <button
                        onClick={() => handleLogFood(food, 'snack')}
                        disabled={loggingFoodId === food._id}
                        className="block mt-1 text-[11px] text-emerald-400 hover:underline text-right"
                      >
                        + Log Snack
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
