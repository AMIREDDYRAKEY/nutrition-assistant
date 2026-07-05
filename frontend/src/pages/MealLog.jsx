import { useState, useEffect, useCallback } from 'react';
import { getMealLogs, addMealLog, deleteMealItem, updateWater, searchFoods } from '../services/api';
import { useAuth } from '../context/AuthContext';
import MacroProgressBar from '../components/MacroProgressBar';
import toast from 'react-hot-toast';
import {
  Plus,
  Trash2,
  Search,
  X,
  Utensils,
  Coffee,
  Sun,
  Moon,
  Apple,
  Droplets,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

// ─── Constants ────────────────────────────────────────────────────────────────

const MEAL_TYPES = [
  { key: 'breakfast', label: 'Breakfast', Icon: Coffee, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { key: 'lunch',     label: 'Lunch',     Icon: Sun,    color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
  { key: 'dinner',    label: 'Dinner',    Icon: Moon,   color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
  { key: 'snack',     label: 'Snack',     Icon: Apple,  color: 'text-green-500',  bg: 'bg-green-50 dark:bg-green-900/20' },
];

const MOODS = [
  { key: 'great', emoji: '😄', label: 'Great' },
  { key: 'good',  emoji: '🙂', label: 'Good'  },
  { key: 'okay',  emoji: '😐', label: 'Okay'  },
  { key: 'bad',   emoji: '😞', label: 'Bad'   },
];

const WATER_GOAL      = 2500; // ml
const WATER_INCREMENT = 250;  // ml

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function displayDate(date) {
  const today     = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  if (formatDate(date) === formatDate(today))     return 'Today';
  if (formatDate(date) === formatDate(yesterday)) return 'Yesterday';

  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

function sumMacros(items = []) {
  return items.reduce(
    (acc, item) => ({
      calories: acc.calories + (item.calories || 0),
      protein:  acc.protein  + (item.protein  || 0),
      carbs:    acc.carbs    + (item.carbs     || 0),
      fat:      acc.fat      + (item.fat       || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FoodResultCard({ food, onSelect, selected }) {
  return (
    <button
      onClick={() => onSelect(food)}
      className={`w-full text-left p-3 rounded-xl border transition-all duration-150 hover:shadow-sm ${
        selected
          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
          : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 bg-white dark:bg-gray-800'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-medium text-gray-900 dark:text-white text-sm truncate">{food.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {food.servingSize}{food.servingUnit} &bull; {food.calories} kcal
          </p>
        </div>
        <div className="flex gap-2 shrink-0 text-xs text-gray-500 dark:text-gray-400">
          <span className="text-blue-500 font-medium">P {food.protein}g</span>
          <span className="text-orange-500 font-medium">C {food.carbs}g</span>
          <span className="text-pink-500 font-medium">F {food.fat}g</span>
        </div>
      </div>
    </button>
  );
}

function FoodSearchModal({ mealType, onClose, onAdd }) {
  const [query,       setQuery]       = useState('');
  const [results,     setResults]     = useState([]);
  const [searching,   setSearching]   = useState(false);
  const [selected,    setSelected]    = useState(null);
  const [quantity,    setQuantity]    = useState(1);
  const [servingSize, setServingSize] = useState('');
  const [adding,      setAdding]      = useState(false);

  // Debounced search
  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const id = setTimeout(async () => {
      setSearching(true);
      try {
        const data = await searchFoods(query);
        setResults(Array.isArray(data) ? data : data?.foods || []);
      } catch {
        toast.error('Search failed');
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(id);
  }, [query]);

  const handleSelect = (food) => {
    setSelected(food);
    setServingSize(String(food.servingSize || 100));
    setQuantity(1);
  };

  const handleAdd = async () => {
    if (!selected) return;
    setAdding(true);
    try {
      await onAdd({
        foodId:      selected._id || selected.id,
        foodName:    selected.name,
        quantity:    Number(quantity),
        servingSize: Number(servingSize),
        mealType,
      });
      onClose();
    } catch (err) {
      toast.error(err?.message || 'Failed to add food');
    } finally {
      setAdding(false);
    }
  };

  const meal = MEAL_TYPES.find((m) => m.key === mealType);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            {meal && <meal.Icon className={`w-5 h-5 ${meal.color}`} />}
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Add to {meal?.label}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              autoFocus
              type="text"
              placeholder="Search for food…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSelected(null); }}
              className="input-field pl-9 pr-4 py-2.5 w-full"
            />
            {query && (
              <button
                onClick={() => { setQuery(''); setResults([]); setSelected(null); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 min-h-0">
          {searching && (
            <div className="flex justify-center py-8">
              <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          {!searching && query && results.length === 0 && (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8 text-sm">
              No foods found for &ldquo;{query}&rdquo;
            </p>
          )}
          {!searching && !query && (
            <p className="text-center text-gray-400 dark:text-gray-500 py-8 text-sm">
              Type to search your food database…
            </p>
          )}
          {results.map((food) => (
            <FoodResultCard
              key={food._id || food.id}
              food={food}
              selected={selected?._id === food._id || selected?.id === food.id}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {/* Selected food – quantity/serving */}
        {selected && (
          <div className="p-4 border-t border-gray-100 dark:border-gray-800 space-y-3 bg-gray-50 dark:bg-gray-800/50">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
              Selected: <span className="text-primary-600 dark:text-primary-400">{selected.name}</span>
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Quantity</label>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="input-field py-2 w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Serving size (g / ml)
                </label>
                <input
                  type="number"
                  min="1"
                  value={servingSize}
                  onChange={(e) => setServingSize(e.target.value)}
                  className="input-field py-2 w-full text-sm"
                />
              </div>
            </div>
            <button
              onClick={handleAdd}
              disabled={adding}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {adding ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              {adding ? 'Adding…' : 'Add to Meal'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MealSection({ mealType, items = [], onAdd, onDelete, loadingDelete }) {
  const [open,      setOpen]      = useState(true);
  const [showModal, setShowModal] = useState(false);

  const { label, Icon, color, bg } = mealType;
  const totals = sumMacros(items);

  const handleAdd = async (payload) => {
    await onAdd({ ...payload, mealType: mealType.key });
  };

  return (
    <>
      <div className="card overflow-hidden">
        {/* Section header */}
        <button
          onClick={() => setOpen((o) => !o)}
          className={`w-full flex items-center justify-between p-4 ${bg} transition-colors hover:opacity-90`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-white dark:bg-gray-900/40 shadow-sm`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-800 dark:text-white text-sm">{label}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {items.length} item{items.length !== 1 ? 's' : ''} &bull; {Math.round(totals.calories)} kcal
              </p>
            </div>
          </div>
          <svg
            className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Collapsed body */}
        {open && (
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {items.length === 0 ? (
              <p className="text-center text-gray-400 dark:text-gray-500 py-6 text-sm">
                No items logged yet
              </p>
            ) : (
              items.map((item) => (
                <div
                  key={item._id || item.id}
                  className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-white truncate">{item.foodName || item.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {item.quantity} × {item.servingSize}g &bull;{' '}
                      <span className="text-blue-500">P {Math.round(item.protein)}g</span>{' '}
                      <span className="text-orange-500">C {Math.round(item.carbs)}g</span>{' '}
                      <span className="text-pink-500">F {Math.round(item.fat)}g</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-2">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {Math.round(item.calories)} kcal
                    </span>
                    <button
                      onClick={() => onDelete(item._id || item.id)}
                      disabled={loadingDelete === (item._id || item.id)}
                      className="p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      {loadingDelete === (item._id || item.id) ? (
                        <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Add food button */}
            <div className="p-3">
              <button
                onClick={() => setShowModal(true)}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-primary-400 hover:text-primary-600 dark:hover:border-primary-500 dark:hover:text-primary-400 transition-colors text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                Add Food
              </button>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <FoodSearchModal
          mealType={mealType.key}
          onClose={() => setShowModal(false)}
          onAdd={handleAdd}
        />
      )}
    </>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MealLog() {
  const { user } = useAuth();

  // State
  const [currentDate,    setCurrentDate]    = useState(new Date());
  const [logData,        setLogData]        = useState(null);
  const [loading,        setLoading]        = useState(true);
  const [loadingDelete,  setLoadingDelete]  = useState(null);
  const [water,          setWater]          = useState(0);
  const [updatingWater,  setUpdatingWater]  = useState(false);
  const [mood,           setMood]           = useState(null);

  // Targets (fall back to sane defaults)
  const targets = {
    calories: user?.calorieGoal  || 2000,
    protein:  user?.proteinGoal  || 150,
    carbs:    user?.carbsGoal    || 250,
    fat:      user?.fatGoal      || 65,
  };

  // ── Fetch log ────────────────────────────────────────────────────────────────
  const fetchLog = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getMealLogs({ date: formatDate(currentDate) });
      setLogData(data);
      setWater(data?.water || 0);
      setMood(data?.mood  || null);
    } catch (err) {
      toast.error('Failed to load meal log');
      setLogData(null);
    } finally {
      setLoading(false);
    }
  }, [currentDate]);

  useEffect(() => { fetchLog(); }, [fetchLog]);

  // ── Derived totals ────────────────────────────────────────────────────────────
  const allItems = Object.values(logData?.meals || {}).flat();
  const totals   = sumMacros(allItems);

  // ── Handlers ─────────────────────────────────────────────────────────────────
  const handlePrevDay = () => {
    setCurrentDate((d) => { const n = new Date(d); n.setDate(n.getDate() - 1); return n; });
  };
  const handleNextDay = () => {
    const next  = new Date(currentDate);
    const today = new Date();
    next.setDate(next.getDate() + 1);
    if (next <= today) setCurrentDate(next);
  };

  const handleAddMeal = async (payload) => {
    try {
      await addMealLog({ ...payload, date: formatDate(currentDate) });
      toast.success('Food added!');
      await fetchLog();
    } catch (err) {
      toast.error(err?.message || 'Failed to add food');
      throw err;
    }
  };

  const handleDelete = async (itemId) => {
    setLoadingDelete(itemId);
    try {
      await deleteMealItem(itemId);
      toast.success('Item removed');
      await fetchLog();
    } catch {
      toast.error('Failed to delete item');
    } finally {
      setLoadingDelete(null);
    }
  };

  const handleWaterChange = async (delta) => {
    const newVal = Math.max(0, Math.min(WATER_GOAL + WATER_INCREMENT, water + delta));
    if (newVal === water) return;
    setWater(newVal);
    setUpdatingWater(true);
    try {
      await updateWater({ date: formatDate(currentDate), water: newVal });
    } catch {
      toast.error('Failed to update water');
      setWater(water); // revert
    } finally {
      setUpdatingWater(false);
    }
  };

  const handleMoodSelect = (key) => {
    setMood((prev) => (prev === key ? null : key));
    // Persist mood if you have an API; omitted per spec
  };

  const isToday = formatDate(currentDate) === formatDate(new Date());

  // ── Render ────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-5">

        {/* ── Date Navigator ─────────────────────────────────────────────────── */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevDay}
            className="p-2 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>

          <div className="text-center">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{displayDate(currentDate)}</h1>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{formatDate(currentDate)}</p>
          </div>

          <button
            onClick={handleNextDay}
            disabled={isToday}
            className={`p-2 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 transition-colors ${
              isToday
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* ── Loading skeleton ───────────────────────────────────────────────── */}
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="card h-48 bg-gray-200 dark:bg-gray-800" />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="card h-24 bg-gray-200 dark:bg-gray-800" />
            ))}
          </div>
        ) : (
          <>
            {/* ── Summary Card ─────────────────────────────────────────────────── */}
            <div className="card p-5 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <Utensils className="w-5 h-5 text-primary-500" />
                <h2 className="font-semibold text-gray-800 dark:text-white">Daily Summary</h2>
              </div>

              {/* Calorie ring / big number */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {Math.round(totals.calories)}
                    <span className="text-base font-normal text-gray-400 dark:text-gray-500 ml-1">kcal</span>
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    of {targets.calories} kcal goal
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                    {Math.max(0, targets.calories - Math.round(totals.calories))}
                    <span className="text-sm font-normal text-gray-400 ml-1">remaining</span>
                  </p>
                </div>
              </div>

              {/* Macro progress bars */}
              <div className="space-y-3">
                <MacroProgressBar
                  label="Protein"
                  current={Math.round(totals.protein)}
                  target={targets.protein}
                  unit="g"
                  color="blue"
                />
                <MacroProgressBar
                  label="Carbs"
                  current={Math.round(totals.carbs)}
                  target={targets.carbs}
                  unit="g"
                  color="orange"
                />
                <MacroProgressBar
                  label="Fat"
                  current={Math.round(totals.fat)}
                  target={targets.fat}
                  unit="g"
                  color="pink"
                />
              </div>
            </div>

            {/* ── Meal Sections ──────────────────────────────────────────────────── */}
            {MEAL_TYPES.map((mealType) => (
              <MealSection
                key={mealType.key}
                mealType={mealType}
                items={logData?.meals?.[mealType.key] || []}
                onAdd={handleAddMeal}
                onDelete={handleDelete}
                loadingDelete={loadingDelete}
              />
            ))}

            {/* ── Water Tracker ─────────────────────────────────────────────────── */}
            <div className="card p-5">
              <div className="flex items-center gap-2 mb-4">
                <Droplets className="w-5 h-5 text-blue-500" />
                <h2 className="font-semibold text-gray-800 dark:text-white">Water Intake</h2>
                <span className="ml-auto text-sm text-gray-500 dark:text-gray-400">
                  {water} / {WATER_GOAL} ml
                </span>
              </div>

              {/* Progress bar */}
              <div className="relative h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden mb-4">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (water / WATER_GOAL) * 100)}%` }}
                />
              </div>

              {/* Water glasses visual */}
              <div className="flex gap-1.5 flex-wrap mb-4">
                {Array.from({ length: Math.floor(WATER_GOAL / WATER_INCREMENT) }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-7 h-9 rounded-b-lg border-2 transition-colors duration-300 ${
                      (i + 1) * WATER_INCREMENT <= water
                        ? 'bg-blue-400 border-blue-500'
                        : 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => handleWaterChange(-WATER_INCREMENT)}
                  disabled={water <= 0 || updatingWater}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xl font-bold"
                >
                  −
                </button>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{water}</p>
                  <p className="text-xs text-gray-400">ml consumed</p>
                </div>
                <button
                  onClick={() => handleWaterChange(WATER_INCREMENT)}
                  disabled={updatingWater}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xl font-bold"
                >
                  +
                </button>
              </div>

              {water >= WATER_GOAL && (
                <p className="text-center text-sm text-blue-500 dark:text-blue-400 font-medium mt-3">
                  🎉 Daily water goal reached!
                </p>
              )}
            </div>

            {/* ── Mood Selector ─────────────────────────────────────────────────── */}
            <div className="card p-5">
              <h2 className="font-semibold text-gray-800 dark:text-white mb-4">How are you feeling?</h2>
              <div className="grid grid-cols-4 gap-3">
                {MOODS.map(({ key, emoji, label }) => (
                  <button
                    key={key}
                    onClick={() => handleMoodSelect(key)}
                    className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 transition-all duration-150 ${
                      mood === key
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 shadow-sm'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 bg-white dark:bg-gray-800'
                    }`}
                  >
                    <span className="text-2xl">{emoji}</span>
                    <span className={`text-xs font-medium ${mood === key ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400'}`}>
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
