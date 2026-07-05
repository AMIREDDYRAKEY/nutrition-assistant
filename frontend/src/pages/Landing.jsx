import { Link } from 'react-router-dom';
import {
  Utensils,
  BarChart3,
  Calendar,
  BookOpen,
  Target,
  GraduationCap,
  Leaf,
  Star,
  Shield,
  Zap,
  Users,
  CheckCircle,
} from 'lucide-react';

const blobKeyframes = `
  @keyframes blob {
    0%   { transform: translate(0px, 0px) scale(1); }
    33%  { transform: translate(30px, -50px) scale(1.1); }
    66%  { transform: translate(-20px, 20px) scale(0.9); }
    100% { transform: translate(0px, 0px) scale(1); }
  }
  @keyframes float {
    0%   { transform: translateY(0px); }
    50%  { transform: translateY(-20px); }
    100% { transform: translateY(0px); }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px rgba(52, 211, 153, 0.3); }
    50%       { box-shadow: 0 0 50px rgba(52, 211, 153, 0.7); }
  }
`;

const features = [
  {
    icon: Utensils,
    title: 'Meal Tracking',
    description:
      'Log every meal effortlessly with our intuitive interface. Track calories, macros, and micronutrients in real-time to stay on top of your nutritional goals.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: BookOpen,
    title: 'Food Database',
    description:
      'Access our comprehensive library of over 5,000 foods with detailed nutritional breakdowns. Search by name, barcode, or category instantly.',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: Calendar,
    title: 'Meal Planning',
    description:
      'Plan your weekly meals in advance with smart suggestions tailored to your dietary preferences, health goals, and lifestyle requirements.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Target,
    title: 'Smart Recipes',
    description:
      'Discover AI-curated recipes that fit your macros and taste preferences. Each recipe includes full nutritional info and step-by-step instructions.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    description:
      'Visualize your nutrition journey with beautiful charts and insights. Track trends, celebrate milestones, and stay motivated every step of the way.',
    color: 'from-emerald-600 to-green-400',
  },
  {
    icon: GraduationCap,
    title: 'Expert Education',
    description:
      'Learn from certified nutritionists through articles, videos, and interactive guides. Build lasting healthy habits backed by science.',
    color: 'from-teal-600 to-emerald-400',
  },
];

const stats = [
  { value: '50K+', label: 'Active Users', icon: Users },
  { value: '5000+', label: 'Foods in Database', icon: BookOpen },
  { value: '95%', label: 'Success Rate', icon: CheckCircle },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Fitness Enthusiast',
    avatar: 'SJ',
    rating: 5,
    text:
      'NutriGuide completely transformed my relationship with food. I lost 18 pounds in 3 months by simply tracking my meals and following the personalized recommendations. Absolutely life-changing!',
  },
  {
    name: 'Marcus Chen',
    role: 'Marathon Runner',
    avatar: 'MC',
    rating: 5,
    text:
      'As an endurance athlete, nutrition is everything. NutriGuide gives me the precision I need to fuel my training properly. The meal planning feature alone is worth every penny.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Busy Professional',
    avatar: 'ER',
    rating: 5,
    text:
      'I never thought managing my nutrition could be this easy. The smart recipe suggestions fit perfectly into my hectic schedule and my energy levels have never been better.',
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <style>{blobKeyframes}</style>

      {/* ─── Navigation ─────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        style={{ background: 'rgba(2,6,23,0.7)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(52,211,153,0.1)' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#10b981,#0d9488)' }}>
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              NutriGuide
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
            <a href="#stats" className="hover:text-emerald-400 transition-colors">Stats</a>
            <a href="#testimonials" className="hover:text-emerald-400 transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login"
              className="px-4 py-2 text-sm font-medium text-emerald-400 border border-emerald-400/40 rounded-lg hover:bg-emerald-400/10 transition-all duration-200">
              Sign In
            </Link>
            <Link to="/register"
              className="px-4 py-2 text-sm font-medium text-white rounded-lg transition-all duration-200 hover:opacity-90"
              style={{ background: 'linear-gradient(135deg,#10b981,#0d9488)' }}>
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero Section ────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #14532d 0%, #134e4a 50%, #0f172a 100%)' }}>

        {/* Animated Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full opacity-30 blur-3xl"
            style={{
              width: '600px', height: '600px',
              background: 'radial-gradient(circle, #10b981 0%, transparent 70%)',
              top: '-150px', left: '-150px',
              animation: 'blob 8s infinite ease-in-out',
            }} />
          <div className="absolute rounded-full opacity-25 blur-3xl"
            style={{
              width: '500px', height: '500px',
              background: 'radial-gradient(circle, #0d9488 0%, transparent 70%)',
              top: '50%', right: '-100px',
              animation: 'blob 10s infinite ease-in-out 2s',
            }} />
          <div className="absolute rounded-full opacity-20 blur-3xl"
            style={{
              width: '400px', height: '400px',
              background: 'radial-gradient(circle, #059669 0%, transparent 70%)',
              bottom: '-100px', left: '40%',
              animation: 'blob 12s infinite ease-in-out 4s',
            }} />
          {/* Floating particles */}
          {[...Array(12)].map((_, i) => (
            <div key={i}
              className="absolute rounded-full"
              style={{
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                background: `rgba(52,211,153,${Math.random() * 0.6 + 0.2})`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 4 + 4}s ease-in-out infinite ${Math.random() * 3}s`,
              }} />
          ))}
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(52,211,153,1) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto"
          style={{ animation: 'fadeInUp 1s ease-out forwards' }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{ background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.3)', color: '#34d399' }}>
            <Zap className="w-4 h-4" />
            AI-Powered Nutrition Intelligence
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            <span className="block text-white">Your Personal</span>
            <span className="block bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Nutrition Assistant
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Transform your health journey with smart meal tracking, personalized nutrition plans,
            and AI-driven insights. Eat better, feel stronger, live longer — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                background: 'linear-gradient(135deg,#10b981,#0d9488)',
                animation: 'pulse-glow 3s infinite',
              }}>
              <Target className="w-5 h-5" />
              Start Your Journey Free
            </Link>
            <Link to="/login"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
                backdropFilter: 'blur(8px)',
                color: '#fff',
              }}>
              <Shield className="w-5 h-5 text-emerald-400" />
              Sign In
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            {['No credit card required', 'Free forever plan', '50K+ happy users'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32"
          style={{ background: 'linear-gradient(to bottom, transparent, #020617)' }} />
      </section>

      {/* ─── Features Section ────────────────────────────────── */}
      <section id="features" className="py-24 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.25)', color: '#34d399' }}>
              <Leaf className="w-4 h-4" />
              Everything You Need
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features for Your{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Nutrition Goals
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              From beginner-friendly meal tracking to advanced analytics, NutriGuide equips you
              with every tool to master your nutrition journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title}
                  className="group relative rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                  style={{
                    background: 'rgba(15,23,42,0.8)',
                    border: '1px solid rgba(52,211,153,0.1)',
                    backdropFilter: 'blur(12px)',
                    animationDelay: `${index * 0.1}s`,
                  }}>
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.05), rgba(13,148,136,0.05))' }} />
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-emerald-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Stats Section ───────────────────────────────────── */}
      <section id="stats" className="py-24 px-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#052e16 0%,#134e4a 50%,#0f172a 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 50%, #10b981 0%, transparent 50%), radial-gradient(circle at 75% 50%, #0d9488 0%, transparent 50%)',
          }} />
        <div className="relative max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Trusted by{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Thousands
              </span>
            </h2>
            <p className="text-slate-300 text-lg">
              Real results from real people on their nutrition journey.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label}
                  className="text-center group"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(52,211,153,0.2)',
                    borderRadius: '1.5rem',
                    padding: '2.5rem 2rem',
                    backdropFilter: 'blur(16px)',
                    transition: 'all 0.3s ease',
                  }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'linear-gradient(135deg,#10b981,#0d9488)' }}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-5xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-300 font-medium text-lg">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Testimonials Section ────────────────────────────── */}
      <section id="testimonials" className="py-24 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.25)', color: '#34d399' }}>
              <Star className="w-4 h-4" />
              Success Stories
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What Our{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Users Say
              </span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-lg">
              Join thousands of people who have already transformed their health with NutriGuide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name}
                className="rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                style={{
                  background: 'rgba(15,23,42,0.9)',
                  border: '1px solid rgba(52,211,153,0.12)',
                  backdropFilter: 'blur(12px)',
                }}>
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed flex-1">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#10b981,#0d9488)' }}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-slate-500 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ──────────────────────────────────────── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg,#064e3b 0%,#134e4a 50%,#052e16 100%)' }} />
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(ellipse at top left, #10b981 0%, transparent 60%), radial-gradient(ellipse at bottom right, #0d9488 0%, transparent 60%)',
          }} />
        {/* Animated blob */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #34d399, transparent 70%)',
            animation: 'blob 9s infinite ease-in-out',
          }} />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{ background: 'rgba(52,211,153,0.2)', border: '1px solid rgba(52,211,153,0.4)', color: '#6ee7b7' }}>
            <Zap className="w-4 h-4" />
            Start for Free Today
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Ready to Transform
            <br />
            <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
              Your Health?
            </span>
          </h2>
          <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Join over 50,000 people already using NutriGuide to eat smarter, feel better,
            and achieve their health goals. Your journey to optimal nutrition starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: 'linear-gradient(135deg,#10b981,#0d9488)', animation: 'pulse-glow 3s infinite' }}>
              <Target className="w-5 h-5" />
              Create Free Account
            </Link>
            <Link to="/login"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
                color: '#fff',
              }}>
              <Shield className="w-5 h-5 text-emerald-400" />
              Already a member? Sign In
            </Link>
          </div>
          <p className="mt-6 text-slate-400 text-sm">
            No credit card required · Cancel anytime · Free forever plan
          </p>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg,#10b981,#0d9488)' }}>
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  NutriGuide
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                Your AI-powered personal nutrition assistant. Eat smarter, live healthier,
                and achieve your goals with science-backed guidance.
              </p>
              <div className="flex items-center gap-3 mt-6">
                {[Shield, Zap, Star].map((Icon, i) => (
                  <div key={i}
                    className="w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer transition-colors hover:bg-emerald-500/20"
                    style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)' }}>
                    <Icon className="w-4 h-4 text-emerald-400" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Product</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                {['Meal Tracking', 'Food Database', 'Meal Planning', 'Smart Recipes', 'Analytics'].map((item) => (
                  <li key={item}>
                    <a href="#features" className="hover:text-emerald-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                {['About Us', 'Blog', 'Careers', 'Privacy Policy', 'Terms of Service'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-emerald-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} NutriGuide. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <span>Made with</span>
              <span className="text-emerald-400">♥</span>
              <span>for healthier living</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
