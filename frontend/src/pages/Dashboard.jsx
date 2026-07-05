import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getDashboard } from '../services/api';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import MacroProgressBar from '../components/MacroProgressBar';
import {
  Zap,
  Droplets,
  TrendingUp,
  Award,
  Utensils,
  Target,
  Plus,
  Calendar,
  Activity,
} from 'lucide-react';
import { Link } from 'react-router-dom';

// ─── Health Tips ───────────────────────────────────────────────────────────────
const HEALTH_TIPS = [
  '💧 Drinking water before meals can reduce calorie intake by up to 13%.',
  '🥦 Eating fiber-rich foods first helps blunt post-meal blood sugar spikes.',
  '🏃 Even a 10-minute walk after meals improves insulin sensitivity.',
  '🌙 Poor sleep increases hunger hormones — aim for 7–9 hours per night.',
  '🥗 Fill half your plate with vegetables to effortlessly cut calories.',
  '🧠 Chewing slowly gives your brain time to register fullness, reducing overeating.',
  '🫐 Berries are nutritional powerhouses — high in antioxidants and low in calories.',
  '⏰ Consistent meal timing helps regulate your circadian rhythm and metabolism.',
  '💪 Protein at breakfast reduces cravings throughout the day.',
  '🌿 Herbs and spices add flavour with zero calories — experiment freely!',
];

// ─── Helpers ───────────────────────────────────────────────────────────────────
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const formatDate = () =>
  new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const MEAL_TYPE_LABELS = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack: 'Snacks',
};

const MEAL_TYPE_COLORS = {
  breakfast: 'from-amber-500 to-orange-500',
  lunch: 'from-emerald-500 to-teal-500',
  dinner: 'from-violet-500 to-purple-500',
  snack: 'from-pink-500 to-rose-500',
};

const MEAL_TYPE_BG = {
  breakfast: 'bg-amber-500/10 border-amber-500/20',
  lunch: 'bg-emerald-500/10 border-emerald-500/20',
  dinner: 'bg-violet-500/10 border-violet-500/20',
  snack: 'bg-pink-500/10 border-pink-500/20',
};

// ─── Calorie Ring ──────────────────────────────────────────────────────────────
const CalorieRing = ({ consumed = 0, target = 2000 }) => {
  const size = 120;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(consumed / (target || 1), 1);
  const offset = circumference - pct * circumference;
  const colour =
    pct >= 1 ? '#ef4444' : pct >= 0.75 ? '#f59e0b' : '#6366f1';

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#1e293b"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colour}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease, stroke 0.5s ease' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-lg font-bold text-white leading-none">{Math.round(pct * 100)}%</span>
        <span className="text-xs text-slate-400 mt-0.5">of goal</span>
      </div>
    </div>
  );
};

// ─── Skeleton ──────────────────────────────────────────────────────────────────
const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse rounded-xl bg-slate-800/60 ${className}`} />
);

const DashboardSkeleton = () => (
  <div className="min-h-screen bg-slate-950 p-6 space-y-6">
    <Skeleton className="h-16 w-72" />
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-36" />)}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Skeleton className="h-64 lg:col-span-2" />
      <Skeleton className="h-64" />
    </div>
    <Skeleton className="h-72" />
  </div>
);

// ─── Stat Card ─────────────────────────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, unit, sub, accent, children }) => (
  <div className="card card-hover flex flex-col gap-3 p-5">
    <div className="flex items-center justify-between">
      <div className={`p-2 rounded-lg ${accent} bg-opacity-10`}>
        <Icon size={18} className={accent.replace('bg-', 'text-').replace('/10', '')} />
      </div>
      <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">{label}</span>
    </div>
    {children ?? (
      <>
        <div className="flex items-end gap-1">
          <span className="text-2xl font-bold text-white">{value ?? '—'}</span>
          {unit && <span className="text-sm text-slate-400 mb-0.5">{unit}</span>}
        </div>
        {sub && <p className="text-xs text-slate-500">{sub}</p>}
      </>
    )}
  </div>
);

// ─── Quick Action ──────────────────────────────────────────────────────────────
const QuickAction = ({ to, icon: Icon, label, description, gradient }) => (
  <Link to={to} className="card card-hover group flex items-center gap-4 p-5 no-underline">
    <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} shadow-lg group-hover:scale-110 transition-transform`}>
      <Icon size={22} className="text-white" />
    </div>
    <div>
      <p className="font-semibold text-white">{label}</p>
      <p className="text-xs text-slate-400">{description}</p>
    </div>
    <Plus size={16} className="ml-auto text-slate-600 group-hover:text-indigo-400 transition-colors" />
  </Link>
);

// ─── Custom Recharts Tooltip ───────────────────────────────────────────────────
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 shadow-xl text-sm">
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="text-indigo-400 font-bold">{payload[0].value} kcal</p>
    </div>
  );
};

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Dashboard() {
  const { user } = useAuth();
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tipIndex, setTipIndex] = useState(() => Math.floor(Math.random() * HEALTH_TIPS.length));

  // Rotate tip every 8 s
  useEffect(() => {
    const id = setInterval(
      () => setTipIndex((i) => (i + 1) % HEALTH_TIPS.length),
      8000,
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getDashboard();
        if (!cancelled) setDashData(data);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchData();
    return () => { cancelled = true; };
  }, []);

  if (loading) return <DashboardSkeleton />;

  // ── Derived values (fall back gracefully) ────────────────────────────────────
  const today = dashData?.today ?? {};
  const calories = today.summary?.totalCalories ?? 0;
  const calorieTarget = user?.dailyCalorieTarget ?? dashData?.dailyCalorieTarget ?? 2000;
  const protein = today.summary?.totalProtein ?? 0;
  const water = today.waterIntake ?? 0;
  const streak = dashData?.stats?.streakDays ?? 0;
  const weeklyData = dashData?.weeklyData ?? [];
  const meals = today.meals ?? [];
  const macroTargets = user?.macroTargets ?? dashData?.macroTargets ?? {};

  // Group meals by mealType
  const groupedMeals = meals.reduce((acc, meal) => {
    const key = meal.mealType ?? 'snack';
    if (!acc[key]) acc[key] = [];
    acc[key].push(meal);
    return acc;
  }, {});

  const mealTypeOrder = ['breakfast', 'lunch', 'dinner', 'snack'];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── Header ──────────────────────────────────────────────────────────── */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">
              <span className="gradient-text">{getGreeting()}</span>
              {user?.name ? `, ${user.name.split(' ')[0]}` : ''}! 👋
            </h1>
            <p className="text-slate-400 mt-1 flex items-center gap-2">
              <Calendar size={14} />
              {formatDate()}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 flex items-center gap-2">
              <Activity size={16} className="text-indigo-400" />
              <span className="text-sm text-slate-300">Daily Goal: <strong className="text-white">{calorieTarget} kcal</strong></span>
            </div>
          </div>
        </header>

        {/* ── Top Stats ───────────────────────────────────────────────────────── */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Calories with ring */}
          <div className="card card-hover p-5 col-span-2 sm:col-span-1 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-indigo-500/10">
                <Zap size={18} className="text-indigo-400" />
              </div>
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">Today's Calories</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="flex items-end gap-1">
                  <span className="text-2xl font-bold text-white">{calories}</span>
                  <span className="text-sm text-slate-400 mb-0.5">kcal</span>
                </div>
                <p className="text-xs text-slate-500">of {calorieTarget} goal</p>
                <p className="text-xs mt-1">
                  <span className={calories >= calorieTarget ? 'text-red-400' : 'text-emerald-400'}>
                    {calories >= calorieTarget
                      ? `+${calories - calorieTarget} over`
                      : `${calorieTarget - calories} remaining`}
                  </span>
                </p>
              </div>
              <CalorieRing consumed={calories} target={calorieTarget} />
            </div>
          </div>

          {/* Protein */}
          <StatCard
            icon={Target}
            label="Protein"
            value={protein}
            unit="g"
            sub={macroTargets.protein ? `Target: ${macroTargets.protein}g` : 'Keep it up!'}
            accent="bg-rose-500/10"
          />

          {/* Water */}
          <StatCard
            icon={Droplets}
            label="Water Intake"
            value={(water / 1000).toFixed(1)}
            unit="L"
            sub="Stay hydrated 💧"
            accent="bg-cyan-500/10"
          />

          {/* Streak */}
          <StatCard
            icon={Award}
            label="Weekly Streak"
            value={streak}
            unit={streak === 1 ? 'day' : 'days'}
            sub="Keep the momentum!"
            accent="bg-amber-500/10"
          />
        </section>

        {/* ── Weekly Chart + Macro Section ────────────────────────────────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Calories Area Chart */}
          <div className="card p-6 lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-white flex items-center gap-2">
                  <TrendingUp size={18} className="text-indigo-400" />
                  Weekly Calories
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Last 7 days overview</p>
              </div>
            </div>
            {weeklyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={weeklyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#64748b', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="calories"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#calGrad)"
                    dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#0f172a' }}
                    activeDot={{ r: 6 }}
                  />
                  {/* Target reference line */}
                  {calorieTarget && (
                    <Area
                      type="monotone"
                      dataKey={() => calorieTarget}
                      stroke="#4ade80"
                      strokeWidth={1.5}
                      strokeDasharray="5 4"
                      fill="none"
                      dot={false}
                      activeDot={false}
                      legendType="none"
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-48 flex items-center justify-center text-slate-600">
                <div className="text-center space-y-2">
                  <TrendingUp size={32} className="mx-auto opacity-40" />
                  <p className="text-sm">No weekly data yet — start logging meals!</p>
                </div>
              </div>
            )}
          </div>

          {/* Macros */}
          <div className="card p-6 space-y-5">
            <div>
              <h2 className="font-semibold text-white flex items-center gap-2">
                <Activity size={18} className="text-indigo-400" />
                Today's Macros
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">vs. your daily targets</p>
            </div>
            <div className="space-y-4">
              <MacroProgressBar
                label="Protein"
                current={protein}
                target={macroTargets.protein ?? 150}
                unit="g"
                color="bg-rose-500"
              />
              <MacroProgressBar
                label="Carbs"
                current={today.summary?.totalCarbs ?? 0}
                target={macroTargets.carbs ?? 250}
                unit="g"
                color="bg-amber-500"
              />
              <MacroProgressBar
                label="Fat"
                current={today.summary?.totalFat ?? 0}
                target={macroTargets.fat ?? 65}
                unit="g"
                color="bg-cyan-500"
              />
              <MacroProgressBar
                label="Fiber"
                current={today.summary?.totalFiber ?? 0}
                target={macroTargets.fiber ?? 30}
                unit="g"
                color="bg-emerald-500"
              />
            </div>
          </div>
        </section>

        {/* ── Today's Meals + Quick Actions ────────────────────────────────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Meals */}
          <div className="card p-6 lg:col-span-2 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white flex items-center gap-2">
                <Utensils size={18} className="text-indigo-400" />
                Today's Meals
              </h2>
              <Link
                to="/meal-log"
                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
              >
                View all <Plus size={12} />
              </Link>
            </div>

            {mealTypeOrder.some((t) => groupedMeals[t]?.length) ? (
              <div className="space-y-4">
                {mealTypeOrder.map((type) => {
                  const entries = groupedMeals[type];
                  if (!entries?.length) return null;
                  const totalCal = entries.reduce((s, m) => s + (m.calories ?? 0), 0);
                  return (
                    <div key={type} className={`border rounded-xl p-4 ${MEAL_TYPE_BG[type]}`}>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`text-sm font-semibold bg-gradient-to-r ${MEAL_TYPE_COLORS[type]} bg-clip-text text-transparent`}
                        >
                          {MEAL_TYPE_LABELS[type]}
                        </span>
                        <span className="text-xs text-slate-400">{totalCal} kcal</span>
                      </div>
                      <ul className="space-y-1.5">
                        {entries.map((entry, idx) => (
                          <li key={idx} className="flex items-center justify-between text-sm">
                            <span className="text-slate-300 truncate max-w-[60%]">
                              {entry.foodName ?? entry.name ?? 'Food item'}
                            </span>
                            <div className="flex items-center gap-3 text-slate-500 text-xs">
                              {entry.quantity && (
                                <span>{entry.quantity}{entry.unit ?? 'g'}</span>
                              )}
                              <span className="text-slate-400 font-medium">{entry.calories ?? 0} kcal</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-slate-600 space-y-3">
                <Utensils size={36} className="opacity-30" />
                <p className="text-sm">No meals logged today yet.</p>
                <Link to="/meal-log" className="btn-primary text-xs px-4 py-2">
                  Log your first meal
                </Link>
              </div>
            )}
          </div>

          {/* Quick Actions + Tip */}
          <div className="space-y-5">
            <div className="card p-6 space-y-4">
              <h2 className="font-semibold text-white text-sm uppercase tracking-wide">Quick Actions</h2>
              <div className="space-y-3">
                <QuickAction
                  to="/meal-log"
                  icon={Utensils}
                  label="Log a Meal"
                  description="Record what you ate"
                  gradient="from-indigo-500 to-violet-600"
                />
                <QuickAction
                  to="/food-search"
                  icon={Target}
                  label="Search Food"
                  description="Find nutritional info"
                  gradient="from-emerald-500 to-teal-600"
                />
                <QuickAction
                  to="/meal-planner"
                  icon={Calendar}
                  label="Meal Planner"
                  description="Plan your week"
                  gradient="from-amber-500 to-orange-600"
                />
              </div>
            </div>

            {/* Daily Tip */}
            <div className="card p-5 bg-gradient-to-br from-indigo-950/60 to-slate-900 border-indigo-800/30 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">💡</span>
                <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wide">Daily Tip</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed min-h-[3rem] transition-opacity duration-500">
                {HEALTH_TIPS[tipIndex]}
              </p>
              <div className="flex gap-1">
                {HEALTH_TIPS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTipIndex(i)}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === tipIndex ? 'bg-indigo-400 w-5' : 'bg-slate-700 w-2'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
