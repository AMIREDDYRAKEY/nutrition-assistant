import { useState, useEffect, useCallback } from 'react';
import { searchFoods, addMealLog } from '../services/api';
import FoodCard from '../components/FoodCard';
import { Search, Filter, X, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = [
  'All',
  'Fruits',
  'Vegetables',
  'Grains',
  'Proteins',
  'Dairy',
  'Legumes',
  'Nuts & Seeds',
  'Seafood',
  'Poultry',
  'Meat',
  'Eggs',
  'Snacks',
  'Beverages',
  'Sweets',
  'Fats & Oils',
];

const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];

const ITEMS_PER_PAGE = 12;

// ─── Loading Skeleton ────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="h-40 bg-gray-700 rounded-lg mb-4" />
      <div className="h-4 bg-gray-700 rounded w-3/4 mb-2" />
      <div className="h-3 bg-gray-700 rounded w-1/2 mb-4" />
      <div className="flex justify-between items-center">
        <div className="h-3 bg-gray-700 rounded w-1/4" />
        <div className="h-8 bg-gray-700 rounded w-16" />
      </div>
    </div>
  );
}

// ─── Add-to-Log Modal ─────────────────────────────────────────────────────────
function AddFoodModal({ food, onClose }) {
  const [mealType, setMealType] = useState('breakfast');
  const [quantity, setQuantity] = useState(1);
  const [servingSize, setServingSize] = useState(food?.serving_size || 100);
  const [submitting, setSubmitting] = useState(false);

  const baseCalories = food?.calories ?? 0;
  const baseServing = food?.serving_size || 100;
  const calculatedCalories = Math.round(
    (baseCalories / baseServing) * servingSize * quantity
  );

  const handleConfirm = async () => {
    if (!food) return;
    setSubmitting(true);
    try {
      await addMealLog({
        food_id: food.id || food._id,
        date: new Date().toISOString().split('T')[0],
        meal_type: mealType,
        quantity: Number(quantity),
        serving_size: Number(servingSize),
      });
      toast.success(`${food.name} added to ${mealType}!`);
      onClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to log food.');
    } finally {
      setSubmitting(false);
    }
  };

  // Close on backdrop click
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      onClick={handleBackdrop}
    >
      <div className="card w-full max-w-md relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold text-white leading-tight">
              {food?.name}
            </h2>
            <p className="text-sm text-gray-400 mt-0.5">
              {baseCalories} kcal per {baseServing}g
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors ml-4 mt-0.5"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Meal Type */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Meal Type
          </label>
          <div className="grid grid-cols-2 gap-2">
            {MEAL_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setMealType(type)}
                className={`py-2 px-3 rounded-lg text-sm font-medium capitalize transition-all border ${
                  mealType === type
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                    : 'border-gray-600 text-gray-400 hover:border-gray-500 hover:text-gray-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity & Serving Size */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Quantity
            </label>
            <input
              type="number"
              min="0.1"
              step="0.1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="input-field w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Serving Size (g)
            </label>
            <input
              type="number"
              min="1"
              value={servingSize}
              onChange={(e) => setServingSize(e.target.value)}
              className="input-field w-full"
            />
          </div>
        </div>

        {/* Calculated Calories */}
        <div className="flex items-center justify-between bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 mb-6">
          <span className="text-sm text-gray-400">Calculated Calories</span>
          <span className="text-lg font-bold text-emerald-400">
            {calculatedCalories} kcal
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="btn-secondary flex-1"
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="btn-primary flex-1"
            disabled={submitting}
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                Logging…
              </span>
            ) : (
              'Confirm & Log'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState({ query, category }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-4">
        <Search size={28} className="text-gray-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-300 mb-1">
        No foods found
      </h3>
      <p className="text-sm text-gray-500 max-w-xs">
        {query
          ? `We couldn't find any results for "${query}"${
              category !== 'All' ? ` in ${category}` : ''
            }. Try a different search term.`
          : `No foods in the ${category} category yet.`}
      </p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function FoodSearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);

  // ── Debounce query ──────────────────────────────────────────────────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  // ── Reset page when category changes ───────────────────────────────────────
  useEffect(() => {
    setCurrentPage(1);
  }, [category]);

  // ── Fetch foods ─────────────────────────────────────────────────────────────
  const fetchFoods = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      };
      if (debouncedQuery) params.query = debouncedQuery;
      if (category !== 'All') params.category = category;

      const response = await searchFoods(params);

      // Support both { data: [], total: N } and plain array responses
      if (Array.isArray(response)) {
        setFoods(response);
        setTotalItems(response.length);
      } else {
        setFoods(response?.data ?? response?.foods ?? []);
        setTotalItems(
          response?.total ?? response?.totalCount ?? response?.data?.length ?? 0
        );
      }
    } catch (err) {
      toast.error('Failed to load foods. Please try again.');
      setFoods([]);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, category, currentPage]);

  useEffect(() => {
    fetchFoods();
  }, [fetchFoods]);

  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const handleClearSearch = () => {
    setQuery('');
    setDebouncedQuery('');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── Page Header ─────────────────────────────────────────────────── */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-1">Food Search</h1>
          <p className="text-gray-400 text-sm">
            Search and log foods to track your nutrition
          </p>
        </div>

        {/* ── Search Bar ──────────────────────────────────────────────────── */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search foods (e.g. apple, chicken, oats…)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input-field w-full pl-10 pr-10"
            />
            {query && (
              <button
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
          {/* Filter toggle (mobile) */}
          <button
            onClick={() => setShowFilters((p) => !p)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all md:hidden ${
              showFilters
                ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
                : 'border-gray-700 text-gray-400 hover:border-gray-600'
            }`}
          >
            <Filter size={16} />
            Filters
          </button>
        </div>

        {/* ── Category Tabs ────────────────────────────────────────────────── */}
        <div
          className={`mb-8 ${
            showFilters ? 'block' : 'hidden md:block'
          }`}
        >
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap border ${
                  category === cat
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                    : 'border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Result Count ─────────────────────────────────────────────────── */}
        {!loading && foods.length > 0 && (
          <p className="text-sm text-gray-500 mb-4">
            Showing{' '}
            <span className="text-gray-300 font-medium">{foods.length}</span>{' '}
            {totalItems > foods.length && (
              <>
                of{' '}
                <span className="text-gray-300 font-medium">{totalItems}</span>{' '}
              </>
            )}
            result{totalItems !== 1 ? 's' : ''}
            {debouncedQuery && (
              <>
                {' '}for{' '}
                <span className="text-emerald-400 font-medium">
                  "{debouncedQuery}"
                </span>
              </>
            )}
            {category !== 'All' && (
              <>
                {' '}in{' '}
                <span className="text-emerald-400 font-medium">{category}</span>
              </>
            )}
          </p>
        )}

        {/* ── Food Grid ────────────────────────────────────────────────────── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : foods.length === 0 ? (
          <EmptyState query={debouncedQuery} category={category} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {foods.map((food) => (
              <FoodCard
                key={food.id || food._id}
                food={food}
                onAdd={() => setSelectedFood(food)}
              />
            ))}
          </div>
        )}

        {/* ── Pagination ───────────────────────────────────────────────────── */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-700 text-sm font-medium text-gray-300 hover:border-gray-500 hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (page) =>
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - currentPage) <= 1
                )
                .reduce((acc, page, idx, arr) => {
                  if (idx > 0 && page - arr[idx - 1] > 1) {
                    acc.push('...');
                  }
                  acc.push(page);
                  return acc;
                }, [])
                .map((item, idx) =>
                  item === '...' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="w-9 text-center text-gray-500 text-sm"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      onClick={() => setCurrentPage(item)}
                      className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                        currentPage === item
                          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
            </div>

            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(p + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-700 text-sm font-medium text-gray-300 hover:border-gray-500 hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* ── Add-to-Log Modal ──────────────────────────────────────────────── */}
      {selectedFood && (
        <AddFoodModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      )}
    </div>
  );
}
