const MacroProgressBar = ({ label, current, target, color, unit = 'g' }) => {
  const percentage = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  const isOver = current > target;

  const colorMap = {
    protein: { bar: 'bg-blue-500', text: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30' },
    carbs: { bar: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30' },
    fat: { bar: 'bg-rose-500', text: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-100 dark:bg-rose-900/30' },
    fiber: { bar: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
    calories: { bar: 'bg-gradient-to-r from-primary-500 to-teal-500', text: 'text-primary-600 dark:text-primary-400', bg: 'bg-primary-100 dark:bg-primary-900/30' },
  };

  const c = colorMap[color] || colorMap.protein;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className={`font-semibold ${c.text}`}>{label}</span>
        <div className="flex items-center gap-1">
          <span className={`font-bold ${c.text}`}>{Math.round(current)}</span>
          <span className="text-gray-400 dark:text-gray-500">/ {target}{unit}</span>
          {isOver && <span className="text-xs text-red-500 font-medium">Over!</span>}
        </div>
      </div>
      <div className={`h-2.5 rounded-full overflow-hidden ${c.bg}`}>
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${isOver ? 'bg-red-500' : c.bar}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-xs text-gray-400 dark:text-gray-500 text-right">{Math.round(percentage)}%</div>
    </div>
  );
};

export default MacroProgressBar;
