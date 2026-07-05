import { useState, useEffect } from 'react';
import { getActiveMealPlan, createMealPlan, searchFoods } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import {
  Calendar, Plus, X, Search, ChefHat, Trash2, Save,
  ChevronLeft, ChevronRight
} from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

const MEAL_COLORS = {
  Breakfast: 'from-amber-500/20 to-yellow-500/10 border-amber-500/30',
  Lunch:     'from-emerald-500/20 to-green-500/10 border-emerald-500/30',
  Dinner:    'from-blue-500/20 to-indigo-500/10 border-blue-500/30',
  Snack:     'from-purple-500/20 to-pink-500/10 border-purple-500/30',
};

const MEAL_ICONS = {
  Breakfast: '🌅',
  Lunch:     '☀️',
  Dinner:    '🌙',
  Snack:     '🍎',
};

const buildEmptyPlan = () => {
  const plan = {};
  DAYS.forEach(day => {
    plan[day] = {};
    MEAL_TYPES.forEach(meal => {
      plan[day][meal] = [];
    });
  });
  return plan;
};

const getWeekDates = (offset = 0) => {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=Sun
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((dayOfWeek + 6) % 7) + offset * 7);
  return DAYS.map((_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
};

const formatDate = (date) =>
  date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

const calcSlotCalories = (foods) =>
  foods.reduce((sum, f) => sum + (f.calories || 0), 0);

const calcDayCalories = (dayData) =>
  MEAL_TYPES.reduce((sum, m) => sum + calcSlotCalories(dayData[m] || []), 0);

export default function MealPlanner() {
  const { user } = useAuth();

  const [plan, setPlan] = useState(buildEmptyPlan());
  const [planName, setPlanName] = useState('My Weekly Meal Plan');
  const [weekOffset, setWeekOffset] = useState(0);
  const [weekDates, setWeekDates] = useState(getWeekDates(0));

  const [selectedCell, setSelectedCell] = useState(null); // { day, mealType }
  const [searchModal, setSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load active meal plan on mount
  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const data = await getActiveMealPlan();
        if (data && data.meals) {
          const loaded = buildEmptyPlan();
          data.meals.forEach(meal => {
            const day = meal.day;
            const type = meal.meal_type;
            if (loaded[day] && loaded[day][type]) {
              loaded[day][type] = meal.foods || [];
            }
          });
          setPlan(loaded);
          if (data.name) setPlanName(data.name);
        }
      } catch {
        // No active plan yet, use empty
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, []);

  useEffect(() => {
    setWeekDates(getWeekDates(weekOffset));
  }, [weekOffset]);

  // Debounced food search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const results = await searchFoods(searchQuery);
        setSearchResults(results?.foods ?? results ?? []);
      } catch {
        toast.error('Search failed. Please try again.');
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const openSearchModal = (day, mealType) => {
    setSelectedCell({ day, mealType });
    setSearchQuery('');
    setSearchResults([]);
    setSearchModal(true);
  };

  const closeSearchModal = () => {
    setSearchModal(false);
    setSelectedCell(null);
    setSearchQuery('');
    setSearchResults([]);
  };

  const addFood = (food) => {
    if (!selectedCell) return;
    const { day, mealType } = selectedCell;
    setPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealType]: [...(prev[day][mealType] || []), { ...food, uid: Date.now() + Math.random() }],
      },
    }));
    toast.success(`Added ${food.name || food.food_name} to ${mealType}`);
  };

  const removeFood = (day, mealType, uid) => {
    setPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealType]: prev[day][mealType].filter(f => f.uid !== uid),
      },
    }));
  };

  const clearSlot = (day, mealType) => {
    setPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealType]: [],
      },
    }));
  };

  const savePlan = async () => {
    setSaving(true);
    try {
      const meals = [];
      DAYS.forEach(day => {
        MEAL_TYPES.forEach(mealType => {
          if (plan[day][mealType].length > 0) {
            meals.push({
              day,
              meal_type: mealType,
              foods: plan[day][mealType],
            });
          }
        });
      });
      await createMealPlan({
        name: planName,
        week_offset: weekOffset,
        meals,
      });
      toast.success('Meal plan saved successfully!');
    } catch {
      toast.error('Failed to save meal plan.');
    } finally {
      setSaving(false);
    }
  };

  const weeklyTotal = DAYS.reduce((sum, day) => sum + calcDayCalories(plan[day]), 0);

  const today = new Date();
  const isCurrentWeek = weekOffset === 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400">Loading meal plan…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 pb-16">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 sticky top-0 z-30">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Meal Planner</h1>
                <p className="text-xs text-gray-400">Plan your week, hit your goals</p>
              </div>
            </div>

            {/* Plan name */}
            <input
              type="text"
              value={planName}
              onChange={e => setPlanName(e.target.value)}
              className="input-field flex-1 min-w-0 sm:max-w-xs text-sm"
              placeholder="Plan name…"
            />

            <button
              onClick={savePlan}
              disabled={saving}
              className="btn-primary flex items-center gap-2 whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving…' : 'Save Plan'}
            </button>
          </div>

          {/* Week navigation */}
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={() => setWeekOffset(o => o - 1)}
              className="btn-secondary flex items-center gap-1 text-sm px-3 py-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span className="font-medium text-white">
                {formatDate(weekDates[0])} – {formatDate(weekDates[6])}
              </span>
              {isCurrentWeek && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium border border-emerald-500/30">
                  This Week
                </span>
              )}
            </div>
            <button
              onClick={() => setWeekOffset(o => o + 1)}
              className="btn-secondary flex items-center gap-1 text-sm px-3 py-1.5"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Weekly summary card */}
        <div className="card mb-6 p-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/30 to-red-500/20 border border-orange-500/30 flex items-center justify-center text-lg">
                🔥
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Weekly Total</p>
                <p className="text-2xl font-bold text-white">{weeklyTotal.toLocaleString()} <span className="text-sm font-normal text-gray-400">kcal</span></p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/30 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center text-lg">
                📊
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Daily Avg</p>
                <p className="text-2xl font-bold text-white">
                  {Math.round(weeklyTotal / 7).toLocaleString()} <span className="text-sm font-normal text-gray-400">kcal</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/20 border border-purple-500/30 flex items-center justify-center text-lg">
                🍽️
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Meals Planned</p>
                <p className="text-2xl font-bold text-white">
                  {DAYS.reduce((s, d) => s + MEAL_TYPES.filter(m => plan[d][m].length > 0).length, 0)}
                  <span className="text-sm font-normal text-gray-400"> / {DAYS.length * MEAL_TYPES.length}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── DESKTOP GRID ── */}
        <div className="hidden lg:block">
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-3 mb-3">
            {DAYS.map((day, i) => {
              const date = weekDates[i];
              const isToday = isCurrentWeek &&
                date.toDateString() === today.toDateString();
              const dayTotal = calcDayCalories(plan[day]);
              return (
                <div
                  key={day}
                  className={`rounded-xl p-3 text-center ${
                    isToday
                      ? 'bg-emerald-500/20 border border-emerald-500/40'
                      : 'bg-gray-800/60 border border-gray-700/50'
                  }`}
                >
                  <p className={`text-xs font-semibold uppercase tracking-widest ${isToday ? 'text-emerald-400' : 'text-gray-400'}`}>
                    {day.slice(0, 3)}
                  </p>
                  <p className={`text-lg font-bold ${isToday ? 'text-emerald-300' : 'text-white'}`}>
                    {date.getDate()}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{dayTotal} kcal</p>
                </div>
              );
            })}
          </div>

          {/* Meal rows */}
          {MEAL_TYPES.map(mealType => (
            <div key={mealType} className="grid grid-cols-7 gap-3 mb-3">
              {DAYS.map(day => {
                const foods = plan[day][mealType] || [];
                const slotCals = calcSlotCalories(foods);
                return (
                  <MealCell
                    key={day + mealType}
                    day={day}
                    mealType={mealType}
                    foods={foods}
                    slotCals={slotCals}
                    onAddClick={() => openSearchModal(day, mealType)}
                    onRemoveFood={(uid) => removeFood(day, mealType, uid)}
                    onClear={() => clearSlot(day, mealType)}
                  />
                );
              })}
            </div>
          ))}
        </div>

        {/* ── MOBILE: Stacked day-by-day cards ── */}
        <div className="lg:hidden space-y-4">
          {DAYS.map((day, i) => {
            const date = weekDates[i];
            const isToday = isCurrentWeek &&
              date.toDateString() === today.toDateString();
            const dayTotal = calcDayCalories(plan[day]);

            return (
              <div
                key={day}
                className={`rounded-2xl overflow-hidden border ${
                  isToday
                    ? 'border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                    : 'border-gray-700/50'
                } bg-gray-900`}
              >
                {/* Day header */}
                <div className={`px-4 py-3 flex items-center justify-between ${
                  isToday ? 'bg-emerald-500/20' : 'bg-gray-800'
                }`}>
                  <div>
                    <span className={`font-bold text-lg ${isToday ? 'text-emerald-300' : 'text-white'}`}>
                      {day}
                    </span>
                    <span className="text-gray-400 text-sm ml-2">{formatDate(date)}</span>
                    {isToday && (
                      <span className="ml-2 text-xs px-1.5 py-0.5 rounded-full bg-emerald-500 text-white font-medium">Today</span>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-gray-300">{dayTotal} kcal</span>
                </div>

                {/* Meal slots */}
                <div className="p-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {MEAL_TYPES.map(mealType => {
                    const foods = plan[day][mealType] || [];
                    const slotCals = calcSlotCalories(foods);
                    return (
                      <MealCell
                        key={mealType}
                        day={day}
                        mealType={mealType}
                        foods={foods}
                        slotCals={slotCals}
                        onAddClick={() => openSearchModal(day, mealType)}
                        onRemoveFood={(uid) => removeFood(day, mealType, uid)}
                        onClear={() => clearSlot(day, mealType)}
                        compact
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Food Search Modal */}
      {searchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeSearchModal}
          />
          <div className="relative w-full max-w-md bg-gray-900 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
            {/* Modal header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
              <div>
                <h2 className="text-lg font-semibold text-white">Add Food</h2>
                {selectedCell && (
                  <p className="text-xs text-gray-400">
                    {MEAL_ICONS[selectedCell.mealType]} {selectedCell.mealType} · {selectedCell.day}
                  </p>
                )}
              </div>
              <button
                onClick={closeSearchModal}
                className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search input */}
            <div className="px-5 py-3 border-b border-gray-800">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search foods (e.g., chicken, apple…)"
                  className="input-field w-full pl-9 text-sm"
                />
                {searching && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                )}
              </div>
            </div>

            {/* Search results */}
            <div className="overflow-y-auto max-h-80">
              {!searchQuery.trim() && (
                <div className="py-10 text-center text-gray-500 text-sm">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  Start typing to search for foods
                </div>
              )}

              {searchQuery.trim() && !searching && searchResults.length === 0 && (
                <div className="py-10 text-center text-gray-500 text-sm">
                  No foods found for "{searchQuery}"
                </div>
              )}

              {searchResults.map((food, idx) => (
                <button
                  key={food.food_id || food.id || idx}
                  onClick={() => addFood(food)}
                  className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-800 transition-colors text-left border-b border-gray-800/50 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{food.food_name || food.name}</p>
                    <p className="text-xs text-gray-400">{food.serving_size || food.serving || '100g'}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-emerald-400">
                      {food.calories || food.nf_calories || 0} kcal
                    </span>
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-emerald-400" />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="px-5 py-3 border-t border-gray-800 flex justify-end">
              <button onClick={closeSearchModal} className="btn-secondary text-sm">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Meal Cell Component ───────────────────────────────────────────────────────
function MealCell({ day, mealType, foods, slotCals, onAddClick, onRemoveFood, onClear, compact = false }) {
  return (
    <div
      className={`
        rounded-xl border bg-gradient-to-br ${MEAL_COLORS[mealType]}
        flex flex-col gap-2 min-h-[100px]
        ${compact ? 'p-2' : 'p-3'}
      `}
    >
      {/* Slot header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="text-sm">{MEAL_ICONS[mealType]}</span>
          <span className="text-xs font-semibold text-gray-300">{mealType}</span>
        </div>
        {foods.length > 0 && (
          <button
            onClick={onClear}
            title="Clear slot"
            className="text-gray-500 hover:text-red-400 transition-colors"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Foods list */}
      {foods.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {foods.map(food => (
            <div
              key={food.uid}
              className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gray-800/70 border border-gray-700/50 text-xs text-gray-300 max-w-full"
            >
              <span className="truncate max-w-[80px]">{food.food_name || food.name}</span>
              <button
                onClick={() => onRemoveFood(food.uid)}
                className="text-gray-500 hover:text-red-400 transition-colors flex-shrink-0"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Calorie count */}
      {slotCals > 0 && (
        <p className="text-xs text-gray-400 font-medium">{slotCals} kcal</p>
      )}

      {/* Add button */}
      <button
        onClick={onAddClick}
        className="mt-auto flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
      >
        <Plus className="w-3 h-3" />
        Add
      </button>
    </div>
  );
}
