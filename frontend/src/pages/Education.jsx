import { useState } from 'react';
import { BookOpen, Heart, Zap, Shield, Apple, Droplets, ChevronRight, ExternalLink, Star, Clock, Tag } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: 'Understanding Macronutrients',
    category: 'Nutrition Basics',
    readTime: 5,
    difficulty: 'Beginner',
    summary: 'Learn the three core macronutrients — protein, carbohydrates, and fats — and how each plays a vital role in your overall health and energy levels.',
    content: [
      'Macronutrients are the three main categories of nutrients your body needs in large amounts to function: protein, carbohydrates, and fats. Each serves distinct physiological roles and provides energy measured in calories. Understanding how these macros work together is the foundation of any sound nutrition strategy.',
      'Protein is made of amino acids and is essential for building and repairing tissues, supporting immune function, and producing enzymes and hormones. Carbohydrates are the body\'s preferred fuel source, broken down into glucose to power muscles and the brain. Dietary fat supports cell structure, hormone production, and the absorption of fat-soluble vitamins A, D, E, and K.',
      'Finding the right balance of macronutrients depends on your individual goals. Athletes often require higher protein to support muscle repair, while endurance athletes may benefit from higher carbohydrate intake. A general starting point is 40% carbs, 30% protein, and 30% fat — but personalisation is key.',
      'Tracking your macros doesn\'t mean obsessive calorie counting. It\'s about building awareness of what you eat so you can make informed choices. Over time, many people develop intuitive eating habits after gaining a solid understanding of their macro needs.',
    ],
    tags: ['macros', 'nutrition', 'beginner', 'health'],
    icon: '🍽️',
    featured: true,
  },
  {
    id: 2,
    title: 'The Power of Protein',
    category: 'Macronutrients',
    readTime: 7,
    difficulty: 'Beginner',
    summary: 'Discover why protein is the building block of life, how much you truly need, and the best food sources to hit your daily goals.',
    content: [
      'Protein is arguably the most talked-about macronutrient in the health and fitness world, and for good reason. It is composed of 20 amino acids, 9 of which are essential — meaning the body cannot produce them and must obtain them through diet. Every cell in the human body contains protein, making adequate intake non-negotiable.',
      'The recommended daily intake (RDI) for protein is 0.8g per kilogram of body weight for sedentary adults. However, active individuals, athletes, and those looking to build muscle may need anywhere from 1.6g to 2.2g per kilogram. Spreading protein intake across meals (20–40g per serving) optimises muscle protein synthesis throughout the day.',
      'Complete protein sources — those containing all essential amino acids — include animal products such as eggs, chicken, fish, dairy, and beef. Plant-based complete proteins include soy, quinoa, and hemp seeds. Vegans and vegetarians can meet their needs by combining complementary proteins, such as rice and beans, across meals.',
      'Beyond muscle building, adequate protein intake supports satiety (keeping you fuller for longer), thermogenesis (calorie burning during digestion), immune function, and skin health. Research consistently shows higher-protein diets support fat loss while preserving lean muscle mass during a calorie deficit.',
    ],
    tags: ['protein', 'muscle', 'amino acids', 'diet'],
    icon: '💪',
    featured: false,
  },
  {
    id: 3,
    title: 'Carbohydrates: Friend or Foe?',
    category: 'Macronutrients',
    readTime: 6,
    difficulty: 'Beginner',
    summary: 'Cut through the carb confusion — learn the difference between simple and complex carbs, glycaemic index, and how to choose carbs wisely.',
    content: [
      'Carbohydrates have been both praised and vilified over the decades, from high-carb diet movements in the 80s to the low-carb and ketogenic trends of recent years. The truth, as with most things in nutrition, lies somewhere in the middle. Carbohydrates are the body\'s most efficient energy source, especially for the brain and during high-intensity exercise.',
      'Simple carbohydrates, found in sugary drinks, white bread, and sweets, are rapidly digested and cause quick spikes in blood glucose. Complex carbohydrates — found in whole grains, legumes, vegetables, and fruits — are digested more slowly, providing sustained energy and higher amounts of fibre. Fibre is critical for digestive health, blood sugar regulation, and cholesterol management.',
      'The glycaemic index (GI) ranks foods by how quickly they raise blood sugar. Low-GI foods (GI ≤ 55) like oats, lentils, and sweet potato provide steady energy, while high-GI foods like white rice and sugary snacks cause rapid spikes. For most people, prioritising low-to-moderate GI carbohydrates supports stable energy levels and better weight management.',
      'Rather than eliminating carbs, the goal should be choosing quality carbohydrates. Replace refined grains with whole grains, swap sugary snacks for fruit, and pair carbs with protein or fat to slow digestion. This approach supports long-term health far better than any restrictive carb-elimination diet.',
    ],
    tags: ['carbs', 'glycaemic index', 'fibre', 'energy'],
    icon: '🌾',
    featured: false,
  },
  {
    id: 4,
    title: 'Healthy Fats Explained',
    category: 'Macronutrients',
    readTime: 5,
    difficulty: 'Beginner',
    summary: 'Not all fats are created equal. Understand the difference between saturated, unsaturated, and trans fats — and why healthy fats are essential.',
    content: [
      'Fat was once cast as the dietary villain responsible for heart disease and obesity. Decades of research have since revealed a more nuanced picture: the type of fat matters enormously. Healthy fats are not only safe to eat but are essential for a wide range of bodily functions including hormone production, brain health, and vitamin absorption.',
      'Unsaturated fats — both monounsaturated (found in olive oil, avocado, nuts) and polyunsaturated (found in fatty fish, walnuts, flaxseed) — are considered heart-healthy. Omega-3 fatty acids, a type of polyunsaturated fat, have robust evidence supporting their role in reducing inflammation, improving cardiovascular health, and supporting cognitive function.',
      'Saturated fats, found in red meat, butter, and full-fat dairy, have a more complex relationship with health. Moderate consumption appears fine for most people, though replacing some saturated fat with unsaturated sources has been shown to reduce cardiovascular risk. Trans fats, found in partially hydrogenated oils, are the one fat universally agreed to be harmful and should be avoided entirely.',
      'Including healthy fats in your diet supports satiety and can actually aid weight management by reducing cravings. Aim to get at least two portions of fatty fish per week, use olive oil as your primary cooking fat, snack on a small handful of nuts, and add half an avocado to meals when possible. These small changes make a significant cumulative difference.',
    ],
    tags: ['fats', 'omega-3', 'heart health', 'avocado'],
    icon: '🥑',
    featured: false,
  },
  {
    id: 5,
    title: 'Essential Vitamins Guide',
    category: 'Vitamins & Minerals',
    readTime: 8,
    difficulty: 'Intermediate',
    summary: 'A comprehensive overview of the most important vitamins your body needs, what they do, and which foods to eat to avoid deficiencies.',
    content: [
      'Vitamins are organic compounds required in small amounts for normal physiological function. They are classified as either fat-soluble (A, D, E, K) — stored in body fat and the liver — or water-soluble (C and the B vitamins) — which must be replenished regularly as they are not stored in significant amounts. Deficiencies in key vitamins can lead to serious health issues ranging from scurvy (Vitamin C) to rickets (Vitamin D).',
      'Vitamin D, often called the "sunshine vitamin," is synthesised in skin exposed to UVB radiation. In many parts of the world, especially during winter months, deficiency is widespread. Vitamin D is critical for calcium absorption, bone density, immune function, and mood regulation. Food sources include fatty fish, egg yolks, and fortified foods, but supplementation is often necessary.',
      'The B-vitamin family includes eight distinct vitamins (B1 through B12) each playing unique roles in energy metabolism, red blood cell production, and nervous system health. Vitamin B12 is particularly important for vegans and vegetarians as it is found almost exclusively in animal products. Folate (B9) is crucial during pregnancy to prevent neural tube defects.',
      'To ensure adequate vitamin intake, prioritise a diverse, whole-food diet rich in colourful fruits and vegetables, whole grains, lean proteins, and dairy or fortified alternatives. Consider targeted supplementation for nutrients difficult to obtain through food alone (Vitamin D, B12, and Omega-3). Routine blood tests can identify deficiencies before they become symptomatic.',
    ],
    tags: ['vitamins', 'micronutrients', 'deficiency', 'supplements'],
    icon: '💊',
    featured: false,
  },
  {
    id: 6,
    title: 'Hydration & Performance',
    category: 'Healthy Habits',
    readTime: 4,
    difficulty: 'Beginner',
    summary: 'Water is your most critical nutrient. Learn how hydration impacts physical performance, mental clarity, and daily energy levels.',
    content: [
      'The human body is approximately 60% water, and maintaining proper hydration is critical for virtually every bodily function. Water regulates body temperature, transports nutrients, lubricates joints, and facilitates the removal of metabolic waste. Even mild dehydration of 1–2% of body weight can impair physical performance and cognitive function.',
      'General fluid recommendations for adults are around 2–3.5 litres per day, though individual needs vary based on body size, activity level, climate, and diet. A practical guide is to check urine colour — pale yellow indicates good hydration, while dark yellow or amber suggests inadequate fluid intake. Thirst is a late indicator of dehydration, so sipping consistently throughout the day is better than drinking in large amounts infrequently.',
      'For those engaged in moderate-to-intense exercise, additional hydration is essential. A general guideline is to drink 400–600ml of water 2 hours before exercise, sip 150–250ml every 15–20 minutes during activity, and rehydrate post-exercise based on sweat losses. Sports drinks with electrolytes are beneficial for sessions lasting over 60 minutes to replace sodium, potassium, and magnesium lost through sweat.',
      'Hydration needs are also partially met through food. Fruits and vegetables — particularly cucumber, watermelon, celery, and strawberries — have high water content and contribute meaningfully to daily fluid intake. Herbal teas and diluted fruit juices count towards hydration, while caffeinated beverages have a mild diuretic effect and should not be relied upon as the primary hydration source.',
    ],
    tags: ['hydration', 'water', 'performance', 'energy'],
    icon: '💧',
    featured: false,
  },
  {
    id: 7,
    title: 'Calorie Deficit for Weight Loss',
    category: 'Weight Management',
    readTime: 6,
    difficulty: 'Intermediate',
    summary: 'Understand what a calorie deficit truly means, how to calculate yours without crash dieting, and the science behind sustainable fat loss.',
    content: [
      'Weight loss at its most fundamental level comes down to energy balance: consuming fewer calories than you expend over time creates a calorie deficit, prompting the body to draw on stored fat for energy. One kilogram of body fat stores approximately 7,700 kcal, so a consistent deficit of 500–750 kcal per day typically results in 0.5–0.75 kg of fat loss per week — a rate considered safe and sustainable.',
      'To determine your calorie target, start by estimating your Total Daily Energy Expenditure (TDEE) — the calories you burn at rest (Basal Metabolic Rate) plus activity. Online TDEE calculators using the Mifflin-St Jeor equation provide a reasonable starting estimate. Subtracting 500 kcal from your TDEE gives an approximate deficit target, though adjustments based on progress are always necessary.',
      'Quality matters as much as quantity. A 1,500 kcal diet of whole foods — lean proteins, vegetables, whole grains, and healthy fats — will produce different metabolic and hormonal outcomes than 1,500 kcal of processed food. Higher protein intake during a deficit preserves lean muscle mass, maintains metabolism, and increases satiety. Aim for at least 1.6g protein per kg of body weight while in a deficit.',
      'Avoid extreme calorie restriction. Deficits greater than 1,000 kcal per day often trigger adaptive thermogenesis — where the body downregulates metabolic rate — making weight loss progressively harder and increasing risk of nutrient deficiencies, muscle loss, fatigue, and rebound weight gain. Patience, consistency, and gradual adjustments are the hallmarks of successful, lasting fat loss.',
    ],
    tags: ['weight loss', 'calories', 'deficit', 'fat loss'],
    icon: '⚖️',
    featured: false,
  },
  {
    id: 8,
    title: 'Pre & Post Workout Nutrition',
    category: 'Fitness Nutrition',
    readTime: 7,
    difficulty: 'Intermediate',
    summary: 'Optimise your training results with smart pre- and post-workout nutrition strategies backed by sports science.',
    content: [
      'What you eat before and after exercise has a significant impact on your performance, recovery, and long-term progress. Pre-workout nutrition should focus on fuelling the upcoming session, while post-workout nutrition prioritises recovery, muscle protein synthesis, and glycogen replenishment. Getting both right can meaningfully accelerate the results from your training.',
      'The ideal pre-workout meal is consumed 1–3 hours before exercise and should be easily digestible, moderate-to-high in carbohydrates, moderate in protein, and low in fat and fibre (which slow digestion and can cause GI discomfort during training). Good options include oatmeal with banana and a boiled egg, a whole-grain wrap with lean chicken, or Greek yogurt with fruit. If training within 30–60 minutes, opt for a small snack like a banana, rice cake, or sports gel.',
      'Post-workout nutrition is often called the "anabolic window" — a period of heightened muscle protein synthesis and glycogen storage lasting approximately 30–120 minutes post-exercise. Consuming 20–40g of high-quality protein alongside carbohydrates in this window optimises recovery. Whey protein is rapidly absorbed and highly effective, but whole food options like a chicken and rice bowl or tuna wrap are equally valid for most training goals.',
      'Hydration is a critical but often overlooked component of workout nutrition. Begin exercise well-hydrated, maintain fluid intake during longer sessions, and prioritise post-workout rehydration. Adding a pinch of salt to a post-workout meal or consuming electrolyte-rich foods helps replace sodium lost in sweat and accelerates recovery, particularly after intense or prolonged sessions.',
    ],
    tags: ['workout', 'fitness', 'recovery', 'sports nutrition'],
    icon: '🏋️',
    featured: false,
  },
  {
    id: 9,
    title: 'Building Healthy Eating Habits',
    category: 'Healthy Habits',
    readTime: 5,
    difficulty: 'Beginner',
    summary: 'Sustainable nutrition is about consistent habits, not perfection. Discover practical strategies to build a healthy relationship with food for life.',
    content: [
      'Dietary habits are formed through repetition and environmental cues rather than willpower alone. Understanding the habit loop — cue, routine, reward — allows you to redesign your food environment and daily rituals to support healthier choices automatically. Start by identifying your most problematic eating patterns and the triggers that precede them.',
      'Meal planning and preparation are among the most powerful tools for building consistent healthy eating habits. Dedicating 1–2 hours per week to batch-cooking staple ingredients (grains, proteins, roasted vegetables) dramatically reduces the friction of healthy cooking on busy weekdays. Keeping nutritious, ready-to-eat options visible and accessible — such as pre-washed fruit, cut vegetables, and portioned nuts — leverages convenience in your favour.',
      'Mindful eating — paying full attention to the experience of eating without distraction — improves food awareness, reduces overconsumption, and increases satisfaction from meals. Practical mindful eating strategies include eating without screens, chewing thoroughly, pausing between bites, and checking in with hunger and fullness cues before, during, and after meals.',
      'Sustainable healthy eating is not about perfection. A useful framework is the 80/20 rule: aim for nutritious whole foods 80% of the time and allow flexibility for social occasions, cravings, and enjoyment the remaining 20%. This balanced approach prevents the all-or-nothing mentality that derails so many well-intentioned diet attempts and allows healthy eating to become an enjoyable, lifelong habit rather than a temporary restriction.',
    ],
    tags: ['habits', 'mindful eating', 'meal prep', 'lifestyle'],
    icon: '🌱',
    featured: false,
  },
];

const categoryIcons = {
  'Nutrition Basics': <Apple size={15} />,
  'Macronutrients': <Zap size={15} />,
  'Vitamins & Minerals': <Shield size={15} />,
  'Weight Management': <Star size={15} />,
  'Fitness Nutrition': <Heart size={15} />,
  'Healthy Habits': <Droplets size={15} />,
};

const categoryColors = {
  'Nutrition Basics': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  'Macronutrients': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'Vitamins & Minerals': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'Weight Management': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  'Fitness Nutrition': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  'Healthy Habits': 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
};

const difficultyColors = {
  Beginner: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  Intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  Advanced: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

const allCategories = ['All', 'Nutrition Basics', 'Macronutrients', 'Vitamins & Minerals', 'Weight Management', 'Fitness Nutrition', 'Healthy Habits'];

const tips = [
  'Eat the rainbow — different coloured fruits and vegetables provide a diverse range of micronutrients.',
  'Drink a glass of water before each meal to support hydration and reduce overeating.',
  'Prioritise whole foods over processed alternatives at least 80% of the time.',
  'Getting 7–9 hours of sleep per night significantly impacts hunger hormones and food choices.',
  'Adding a handful of leafy greens to your smoothie is an easy way to boost your micronutrient intake.',
];

function ArticleModal({ article, onClose }) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-green-500 to-teal-600 p-8 rounded-t-3xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white text-2xl leading-none"
          >
            ×
          </button>
          <div className="text-5xl mb-3">{article.icon}</div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
              {article.category}
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${difficultyColors[article.difficulty]}`}>
              {article.difficulty}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white leading-tight">{article.title}</h2>
          <div className="flex items-center gap-4 mt-3 text-green-100 text-sm">
            <span className="flex items-center gap-1"><Clock size={13} />{article.readTime} min read</span>
          </div>
        </div>

        <div className="p-6">
          {/* Summary */}
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6 italic border-l-4 border-green-400 pl-4">
            {article.summary}
          </p>

          {/* Content paragraphs */}
          <div className="space-y-4 mb-6">
            {article.content.map((para, i) => (
              <p key={i} className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-full border border-green-100 dark:border-green-800">
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ArticleCard({ article, onClick }) {
  return (
    <div
      className="card-hover bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-5 cursor-pointer flex flex-col"
      onClick={() => onClick(article)}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{article.icon}</span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${categoryColors[article.category] || 'bg-gray-100 text-gray-700'}`}>
          {article.category}
        </span>
      </div>
      <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-snug mb-2">{article.title}</h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4 flex-1 line-clamp-3">{article.summary}</p>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500 text-xs">
          <Clock size={11} />
          <span>{article.readTime} min</span>
        </div>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${difficultyColors[article.difficulty]}`}>
          {article.difficulty}
        </span>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {article.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-[10px] bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded-full">
            #{tag}
          </span>
        ))}
      </div>

      <button className="flex items-center gap-1 text-green-600 dark:text-green-400 text-xs font-semibold mt-auto hover:gap-2 transition-all">
        Read Article <ChevronRight size={13} />
      </button>
    </div>
  );
}

export default function Education() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const todayTip = tips[new Date().getDay() % tips.length];

  const featuredArticle = articles.find((a) => a.featured);
  const filtered = articles.filter((a) => {
    const matchCat = activeCategory === 'All' || a.category === activeCategory;
    return matchCat && !a.featured;
  });
  const allFiltered = articles.filter((a) => activeCategory === 'All' || a.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-12">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 px-6 py-14 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-10 text-8xl">📚</div>
          <div className="absolute bottom-4 right-10 text-7xl">🧠</div>
          <div className="absolute top-8 right-48 text-6xl">🥗</div>
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <BookOpen size={30} />
            <h1 className="text-3xl font-bold">Nutrition Education</h1>
          </div>
          <p className="text-green-100 text-sm max-w-xl leading-relaxed">
            Expand your knowledge with science-backed articles on nutrition, fitness, and healthy living. From beginner basics to advanced topics — there's something for everyone.
          </p>
          <div className="flex items-center gap-6 mt-5 text-green-100 text-sm">
            <span className="flex items-center gap-1.5"><BookOpen size={14} />{articles.length} Articles</span>
            <span className="flex items-center gap-1.5"><Clock size={14} />5–8 min reads</span>
            <span className="flex items-center gap-1.5"><Star size={14} />Expert-reviewed</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
        {/* Category filter tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-1">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-600'
              }`}
            >
              {cat !== 'All' && (
                <span className={activeCategory === cat ? 'text-white' : 'text-gray-400 dark:text-gray-500'}>
                  {categoryIcons[cat]}
                </span>
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* Featured article (only show when All or Nutrition Basics selected) */}
        {featuredArticle && (activeCategory === 'All' || activeCategory === featuredArticle.category) && (
          <div
            className="card-hover bg-gradient-to-br from-green-500 to-teal-600 rounded-3xl p-8 mb-8 cursor-pointer text-white shadow-xl relative overflow-hidden"
            onClick={() => setSelectedArticle(featuredArticle)}
          >
            <div className="absolute top-0 right-0 opacity-10 text-[200px] leading-none select-none pointer-events-none">
              {featuredArticle.icon}
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Star size={11} className="fill-yellow-300 text-yellow-300" /> Featured Article
                </span>
                <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {featuredArticle.category}
                </span>
              </div>
              <div className="text-5xl mb-3">{featuredArticle.icon}</div>
              <h2 className="text-2xl font-bold mb-2 leading-tight">{featuredArticle.title}</h2>
              <p className="text-green-100 text-sm leading-relaxed mb-5 max-w-2xl">{featuredArticle.summary}</p>
              <div className="flex items-center gap-4 text-green-100 text-sm mb-5">
                <span className="flex items-center gap-1"><Clock size={13} />{featuredArticle.readTime} min read</span>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-white/20 text-white`}>
                  {featuredArticle.difficulty}
                </span>
              </div>
              <button className="flex items-center gap-2 bg-white text-green-600 font-bold px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors text-sm shadow-md">
                Read Full Article <ExternalLink size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Results count */}
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Showing <span className="font-semibold text-gray-700 dark:text-gray-200">{allFiltered.length}</span> article{allFiltered.length !== 1 ? 's' : ''}
          {activeCategory !== 'All' && ` in ${activeCategory}`}
        </p>

        {/* Article grid */}
        {(() => {
          const gridArticles = activeCategory === 'All'
            ? articles.filter((a) => !a.featured)
            : articles.filter((a) => a.category === activeCategory && !a.featured);
          
          const allCatArticles = activeCategory === 'All'
            ? articles.filter((a) => !a.featured)
            : articles.filter((a) => a.category === activeCategory);

          const showGrid = activeCategory === 'All'
            ? articles.filter((a) => !a.featured)
            : articles.filter((a) => a.category === activeCategory && (a.featured ? false : true));

          return showGrid.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {showGrid.map((article) => (
                <ArticleCard key={article.id} article={article} onClick={setSelectedArticle} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📭</div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">No additional articles in this category.</p>
            </div>
          );
        })()}

        {/* Tip of the Day */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl p-6 flex items-start gap-4 shadow-lg mt-4">
          <div className="flex-shrink-0 bg-white/30 rounded-full p-3">
            <Zap size={24} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base mb-1">💡 Tip of the Day</h3>
            <p className="text-amber-50 text-sm leading-relaxed">{todayTip}</p>
          </div>
        </div>
      </div>

      {/* Article detail modal */}
      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </div>
  );
}
