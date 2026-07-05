import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';
import toast from 'react-hot-toast';
import {
  User, Mail, Lock, Scale, Ruler, Activity, Target,
  Shield, Bell, Eye, EyeOff, Save, Camera, Settings,
  BarChart3, Zap
} from 'lucide-react';

// ─── Constants ───────────────────────────────────────────────────────────────

const GOALS = [
  { key: 'lose_weight',          label: 'Lose Weight',             icon: '⚖️',  desc: 'Calorie deficit to shed fat' },
  { key: 'maintain_weight',      label: 'Maintain Weight',         icon: '🎯',  desc: 'Stay at current weight' },
  { key: 'gain_weight',          label: 'Gain Weight',             icon: '📈',  desc: 'Calorie surplus to bulk up' },
  { key: 'build_muscle',         label: 'Build Muscle',            icon: '💪',  desc: 'High protein for muscle growth' },
  { key: 'improve_health',       label: 'Improve Health',          icon: '❤️',  desc: 'Balanced nutrition & wellness' },
  { key: 'athletic_performance', label: 'Athletic Performance',    icon: '🏃',  desc: 'Fuel peak performance' },
];

const ACTIVITY_LEVELS = [
  { key: 'sedentary',       label: 'Sedentary',        desc: 'Little or no exercise', multiplier: 1.2 },
  { key: 'lightly_active',  label: 'Lightly Active',   desc: 'Light exercise 1–3 days/week', multiplier: 1.375 },
  { key: 'moderately_active',label: 'Moderately Active',desc: 'Moderate exercise 3–5 days/week', multiplier: 1.55 },
  { key: 'very_active',     label: 'Very Active',      desc: 'Hard exercise 6–7 days/week', multiplier: 1.725 },
  { key: 'extra_active',    label: 'Extra Active',     desc: 'Very hard exercise & physical job', multiplier: 1.9 },
];

const DIETARY_OPTIONS = [
  { key: 'vegetarian',  label: 'Vegetarian',  desc: 'No meat or fish',         icon: '🥗' },
  { key: 'vegan',       label: 'Vegan',        desc: 'No animal products',      icon: '🌱' },
  { key: 'gluten_free', label: 'Gluten Free',  desc: 'No wheat, barley, rye',   icon: '🌾' },
  { key: 'dairy_free',  label: 'Dairy Free',   desc: 'No milk products',        icon: '🥛' },
  { key: 'nut_free',    label: 'Nut Free',     desc: 'No tree nuts or peanuts', icon: '🥜' },
  { key: 'halal',       label: 'Halal',        desc: 'Islamic dietary laws',    icon: '☪️' },
  { key: 'kosher',      label: 'Kosher',       desc: 'Jewish dietary laws',     icon: '✡️' },
  { key: 'keto',        label: 'Keto',         desc: 'Very low carb diet',      icon: '🥑' },
  { key: 'paleo',       label: 'Paleo',        desc: 'Whole foods, no grains',  icon: '🦴' },
];

const TABS = [
  { key: 'personal',    label: 'Personal Info',           icon: User },
  { key: 'goals',       label: 'Goals & Nutrition',       icon: Target },
  { key: 'dietary',     label: 'Dietary Restrictions',    icon: Activity },
  { key: 'security',    label: 'Security',                icon: Shield },
];

// ─── BMI Helpers ─────────────────────────────────────────────────────────────

const calcBMI = (weight, height) => {
  const h = parseFloat(height) / 100;
  const w = parseFloat(weight);
  if (!h || !w || h <= 0) return null;
  return +(w / (h * h)).toFixed(1);
};

const getBMICategory = (bmi) => {
  if (bmi === null) return null;
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-400',   bg: 'bg-blue-500/20 border-blue-500/40' };
  if (bmi < 25)   return { label: 'Normal',       color: 'text-emerald-400', bg: 'bg-emerald-500/20 border-emerald-500/40' };
  if (bmi < 30)   return { label: 'Overweight',   color: 'text-yellow-400', bg: 'bg-yellow-500/20 border-yellow-500/40' };
  return               { label: 'Obese',          color: 'text-red-400',    bg: 'bg-red-500/20 border-red-500/40' };
};

// Mifflin-St Jeor BMR → TDEE
const calcRecommendedCalories = ({ weight, height, age, gender, activityLevel }) => {
  const w = parseFloat(weight);
  const h = parseFloat(height);
  const a = parseFloat(age);
  if (!w || !h || !a) return null;
  const bmr = gender === 'female'
    ? 10 * w + 6.25 * h - 5 * a - 161
    : 10 * w + 6.25 * h - 5 * a + 5;
  const multiplier = ACTIVITY_LEVELS.find(l => l.key === activityLevel)?.multiplier || 1.55;
  return Math.round(bmr * multiplier);
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Profile() {
  const { user, updateUser } = useAuth();

  const [activeTab, setActiveTab] = useState('personal');
  const [saving, setSaving] = useState(false);

  // ── Personal Info ──
  const [personal, setPersonal] = useState({
    name:   user?.name  || '',
    email:  user?.email || '',
    age:    user?.age   || '',
    gender: user?.gender || 'male',
    weight: user?.weight || '',
    height: user?.height || '',
  });

  // ── Goals & Nutrition ──
  const [goals, setGoals] = useState({
    goal:           user?.goal           || 'maintain_weight',
    activity_level: user?.activityLevel  || user?.activity_level || 'moderately_active',
    calorie_target: user?.dailyCalorieTarget || user?.calorie_target || '',
    protein_target: user?.macroTargets?.protein || user?.protein_target || '',
    carbs_target:   user?.macroTargets?.carbs || user?.carbs_target || '',
    fat_target:     user?.macroTargets?.fat || user?.fat_target || '',
    fiber_target:   user?.macroTargets?.fiber || user?.fiber_target || '',
  });

  // ── Dietary Restrictions ──
  const [dietary, setDietary] = useState(
    DIETARY_OPTIONS.reduce((acc, o) => ({
      ...acc,
      [o.key]: user?.dietaryRestrictions?.includes(o.key) || user?.dietary_restrictions?.includes(o.key) || false,
    }), {})
  );

  // ── Security ──
  const [security, setSecurity] = useState({
    current_password: '',
    new_password:     '',
    confirm_password: '',
  });
  const [showPwd, setShowPwd] = useState({ current: false, new: false, confirm: false });

  // Derived BMI
  const bmi = calcBMI(personal.weight, personal.height);
  const bmiCat = getBMICategory(bmi);

  // ─── Save handlers ────────────────────────────────────────────────────────

  const savePersonal = async () => {
    setSaving(true);
    try {
      const updated = await updateProfile({ ...personal });
      updateUser?.(updated);
      toast.success('Personal info updated!');
    } catch {
      toast.error('Failed to update personal info.');
    } finally {
      setSaving(false);
    }
  };

  const saveGoals = async () => {
    setSaving(true);
    try {
      const updated = await updateProfile({
        goal: goals.goal,
        activityLevel: goals.activity_level,
        dailyCalorieTarget: Number(goals.calorie_target),
        macroTargets: {
          protein: Number(goals.protein_target),
          carbs: Number(goals.carbs_target),
          fat: Number(goals.fat_target),
          fiber: Number(goals.fiber_target),
        }
      });
      updateUser?.(updated);
      toast.success('Goals & nutrition updated!');
    } catch {
      toast.error('Failed to update goals.');
    } finally {
      setSaving(false);
    }
  };

  const saveDietary = async () => {
    setSaving(true);
    try {
      const restrictions = Object.entries(dietary)
        .filter(([, v]) => v)
        .map(([k]) => k);
      const updated = await updateProfile({ dietaryRestrictions: restrictions });
      updateUser?.(updated);
      toast.success('Dietary restrictions saved!');
    } catch {
      toast.error('Failed to save dietary restrictions.');
    } finally {
      setSaving(false);
    }
  };

  const saveSecurity = async () => {
    if (security.new_password !== security.confirm_password) {
      toast.error('New passwords do not match.');
      return;
    }
    if (security.new_password.length < 8) {
      toast.error('Password must be at least 8 characters.');
      return;
    }
    setSaving(true);
    try {
      await updateProfile({
        current_password: security.current_password,
        new_password:     security.new_password,
      });
      setSecurity({ current_password: '', new_password: '', confirm_password: '' });
      toast.success('Password changed successfully!');
    } catch {
      toast.error('Failed to change password. Check your current password.');
    } finally {
      setSaving(false);
    }
  };

  const handleCalculateRecommended = () => {
    const rec = calcRecommendedCalories({
      weight: personal.weight,
      height: personal.height,
      age:    personal.age,
      gender: personal.gender,
      activityLevel: goals.activity_level,
    });
    if (!rec) {
      toast.error('Please fill in your height, weight, age, and gender first.');
      return;
    }
    // Standard macro split
    const protein = Math.round((rec * 0.30) / 4);
    const carbs   = Math.round((rec * 0.40) / 4);
    const fat     = Math.round((rec * 0.30) / 9);
    setGoals(g => ({ ...g, calorie_target: rec, protein_target: protein, carbs_target: carbs, fat_target: fat, fiber_target: 30 }));
    toast.success(`Recommended: ${rec} kcal/day`);
  };

  // ─── Avatar ───────────────────────────────────────────────────────────────
  const initials = (personal.name || user?.name || 'U')
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'N/A';

  const goalInfo = GOALS.find(g => g.key === goals.goal);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 pb-16">
      {/* Profile Hero */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-emerald-950/30 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-emerald-900/40">
                {initials}
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-all">
                <Camera className="w-4 h-4" />
              </button>
            </div>

            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-bold text-white">{personal.name || 'Your Name'}</h1>
              <p className="text-gray-400 text-sm mt-0.5 flex items-center justify-center sm:justify-start gap-1">
                <Mail className="w-3.5 h-3.5" />
                {personal.email || user?.email}
              </p>
              {goalInfo && (
                <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm">
                  <span>{goalInfo.icon}</span>
                  <span>{goalInfo.label}</span>
                </div>
              )}
            </div>

            {/* BMI card */}
            {bmi && bmiCat && (
              <div className={`rounded-xl border p-4 text-center min-w-[120px] ${bmiCat.bg}`}>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">BMI</p>
                <p className={`text-3xl font-bold ${bmiCat.color}`}>{bmi}</p>
                <p className={`text-xs font-semibold mt-1 ${bmiCat.color}`}>{bmiCat.label}</p>
              </div>
            )}

            {/* Calorie target */}
            {goals.calorie_target && (
              <div className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-4 text-center min-w-[120px]">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Daily Target</p>
                <p className="text-3xl font-bold text-orange-400">{Number(goals.calorie_target).toLocaleString()}</p>
                <p className="text-xs text-gray-400 mt-1">kcal / day</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        {/* Tabs */}
        <div className="flex gap-1 bg-gray-900 rounded-xl p-1 mb-6 border border-gray-800 overflow-x-auto">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex-1 justify-center ${
                  activeTab === tab.key
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ── Tab: Personal Info ─────────────────────────────────────── */}
        {activeTab === 'personal' && (
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-400" />
                Personal Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={personal.name}
                    onChange={e => setPersonal(p => ({ ...p, name: e.target.value }))}
                    className="input-field w-full"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={personal.email}
                    onChange={e => setPersonal(p => ({ ...p, email: e.target.value }))}
                    className="input-field w-full"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Age</label>
                  <input
                    type="number"
                    min={10} max={120}
                    value={personal.age}
                    onChange={e => setPersonal(p => ({ ...p, age: e.target.value }))}
                    className="input-field w-full"
                    placeholder="25"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Gender</label>
                  <select
                    value={personal.gender}
                    onChange={e => setPersonal(p => ({ ...p, gender: e.target.value }))}
                    className="input-field w-full"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other / Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">
                    <span className="flex items-center gap-1"><Scale className="w-3.5 h-3.5" /> Weight (kg)</span>
                  </label>
                  <input
                    type="number"
                    min={20} max={300} step={0.1}
                    value={personal.weight}
                    onChange={e => setPersonal(p => ({ ...p, weight: e.target.value }))}
                    className="input-field w-full"
                    placeholder="70"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">
                    <span className="flex items-center gap-1"><Ruler className="w-3.5 h-3.5" /> Height (cm)</span>
                  </label>
                  <input
                    type="number"
                    min={100} max={250}
                    value={personal.height}
                    onChange={e => setPersonal(p => ({ ...p, height: e.target.value }))}
                    className="input-field w-full"
                    placeholder="175"
                  />
                </div>
              </div>

              {/* Live BMI display */}
              {bmi && bmiCat && (
                <div className={`mt-4 flex items-center gap-3 p-4 rounded-xl border ${bmiCat.bg}`}>
                  <BarChart3 className={`w-5 h-5 ${bmiCat.color}`} />
                  <div>
                    <p className="text-sm font-medium text-white">
                      BMI: <span className={`font-bold ${bmiCat.color}`}>{bmi}</span>
                      <span className={`ml-2 text-xs px-2 py-0.5 rounded-full border ${bmiCat.bg} ${bmiCat.color}`}>
                        {bmiCat.label}
                      </span>
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">Based on {personal.weight}kg · {personal.height}cm</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button onClick={savePersonal} disabled={saving} className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" />
                {saving ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}

        {/* ── Tab: Goals & Nutrition ─────────────────────────────────── */}
        {activeTab === 'goals' && (
          <div className="space-y-6">
            {/* Goal selector */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                Your Goal
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {GOALS.map(g => (
                  <button
                    key={g.key}
                    onClick={() => setGoals(prev => ({ ...prev, goal: g.key }))}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      goals.goal === g.key
                        ? 'border-emerald-500/50 bg-emerald-500/15 shadow shadow-emerald-500/10'
                        : 'border-gray-700/50 bg-gray-800/40 hover:border-gray-600'
                    }`}
                  >
                    <div className="text-2xl mb-2">{g.icon}</div>
                    <p className={`text-sm font-semibold ${goals.goal === g.key ? 'text-emerald-300' : 'text-white'}`}>
                      {g.label}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5 leading-snug">{g.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Activity level */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                Activity Level
              </h2>
              <div className="space-y-2">
                {ACTIVITY_LEVELS.map(level => (
                  <button
                    key={level.key}
                    onClick={() => setGoals(prev => ({ ...prev, activity_level: level.key }))}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left ${
                      goals.activity_level === level.key
                        ? 'border-yellow-500/40 bg-yellow-500/10'
                        : 'border-gray-700/50 bg-gray-800/40 hover:border-gray-600'
                    }`}
                  >
                    <div>
                      <p className={`font-medium text-sm ${goals.activity_level === level.key ? 'text-yellow-300' : 'text-white'}`}>
                        {level.label}
                      </p>
                      <p className="text-xs text-gray-400">{level.desc}</p>
                    </div>
                    <span className="text-xs text-gray-500">×{level.multiplier}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Macro targets */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Daily Targets
                </h2>
                <button
                  onClick={handleCalculateRecommended}
                  className="btn-secondary text-sm flex items-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5 text-yellow-400" />
                  Calculate Recommended
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  { key: 'calorie_target', label: 'Calories',  unit: 'kcal', color: 'text-orange-400' },
                  { key: 'protein_target', label: 'Protein',   unit: 'g',    color: 'text-red-400' },
                  { key: 'carbs_target',   label: 'Carbs',     unit: 'g',    color: 'text-yellow-400' },
                  { key: 'fat_target',     label: 'Fat',       unit: 'g',    color: 'text-purple-400' },
                  { key: 'fiber_target',   label: 'Fiber',     unit: 'g',    color: 'text-emerald-400' },
                ].map(({ key, label, unit, color }) => (
                  <div key={key}>
                    <label className={`block text-sm mb-1.5 font-medium ${color}`}>{label}</label>
                    <div className="relative">
                      <input
                        type="number"
                        min={0}
                        value={goals[key]}
                        onChange={e => setGoals(g => ({ ...g, [key]: e.target.value }))}
                        className="input-field w-full pr-12"
                        placeholder="0"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">{unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button onClick={saveGoals} disabled={saving} className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" />
                {saving ? 'Saving…' : 'Save Goals'}
              </button>
            </div>
          </div>
        )}

        {/* ── Tab: Dietary Restrictions ───────────────────────────────── */}
        {activeTab === 'dietary' && (
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400" />
                Dietary Restrictions
              </h2>
              <p className="text-sm text-gray-400 mb-5">Select all that apply to you.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {DIETARY_OPTIONS.map(opt => {
                  const checked = dietary[opt.key];
                  return (
                    <button
                      key={opt.key}
                      onClick={() => setDietary(d => ({ ...d, [opt.key]: !d[opt.key] }))}
                      className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${
                        checked
                          ? 'border-emerald-500/40 bg-emerald-500/10'
                          : 'border-gray-700/50 bg-gray-800/40 hover:border-gray-600'
                      }`}
                    >
                      {/* Checkbox */}
                      <div className={`w-5 h-5 rounded-md border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                        checked ? 'bg-emerald-500 border-emerald-500' : 'border-gray-600'
                      }`}>
                        {checked && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <span className="text-lg mr-1">{opt.icon}</span>
                        <p className={`text-sm font-semibold inline-align-top ${checked ? 'text-emerald-300' : 'text-white'}`}>
                          {opt.label}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{opt.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 text-sm text-gray-400">
                {Object.values(dietary).filter(Boolean).length} restriction{Object.values(dietary).filter(Boolean).length !== 1 ? 's' : ''} selected
              </div>
            </div>

            <div className="flex justify-end">
              <button onClick={saveDietary} disabled={saving} className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" />
                {saving ? 'Saving…' : 'Save Restrictions'}
              </button>
            </div>
          </div>
        )}

        {/* ── Tab: Security ───────────────────────────────────────────── */}
        {activeTab === 'security' && (
          <div className="space-y-6">
            {/* Change password */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-400" />
                Change Password
              </h2>
              <div className="space-y-4 max-w-sm">
                {[
                  { key: 'current', label: 'Current Password', field: 'current_password' },
                  { key: 'new',     label: 'New Password',     field: 'new_password' },
                  { key: 'confirm', label: 'Confirm New Password', field: 'confirm_password' },
                ].map(({ key, label, field }) => (
                  <div key={key}>
                    <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
                    <div className="relative">
                      <input
                        type={showPwd[key] ? 'text' : 'password'}
                        value={security[field]}
                        onChange={e => setSecurity(s => ({ ...s, [field]: e.target.value }))}
                        className="input-field w-full pr-10"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPwd(p => ({ ...p, [key]: !p[key] }))}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {showPwd[key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Password strength indicator */}
              {security.new_password && (
                <div className="mt-3 max-w-sm">
                  <div className="flex gap-1">
                    {[1,2,3,4].map(i => {
                      const strength = Math.min(4, [
                        security.new_password.length >= 8,
                        /[A-Z]/.test(security.new_password),
                        /[0-9]/.test(security.new_password),
                        /[^A-Za-z0-9]/.test(security.new_password),
                      ].filter(Boolean).length);
                      const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500'];
                      return (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-all ${
                            i <= strength ? colors[strength - 1] : 'bg-gray-700'
                          }`}
                        />
                      );
                    })}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Use 8+ chars, uppercase, numbers & symbols for a strong password
                  </p>
                </div>
              )}

              {security.confirm_password && security.new_password !== security.confirm_password && (
                <p className="text-xs text-red-400 mt-2">Passwords do not match</p>
              )}

              <div className="mt-5">
                <button onClick={saveSecurity} disabled={saving} className="btn-primary flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  {saving ? 'Updating…' : 'Update Password'}
                </button>
              </div>
            </div>

            {/* Account info */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-gray-400" />
                Account Info
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-sm text-gray-400">Member Since</span>
                  <span className="text-sm text-white font-medium">{memberSince}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-sm text-gray-400">Account Email</span>
                  <span className="text-sm text-white font-medium">{personal.email || user?.email}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm text-gray-400">Account Status</span>
                  <span className="text-sm font-medium text-emerald-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
