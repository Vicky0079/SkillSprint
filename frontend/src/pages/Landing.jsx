import Logo from '../components/Logo';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Sparkles, ArrowRight, Code2, Users, Check, Lightbulb } from 'lucide-react';

const FEATURES = [
  { icon: Code2, title: 'Learn by doing', desc: 'Coding, design and writing challenges, unlocked one step at a time.' },
  { icon: Sparkles, title: 'AI feedback', desc: 'Hints when you are stuck and a detailed review when you submit.' },
  { icon: Trophy, title: 'Rankings and XP', desc: 'Earn XP for every challenge you pass and climb the leaderboard.' },
  { icon: Users, title: 'Get discovered', desc: 'Companies post real challenges and hire from the top performers.' },
];

const STEPS = [
  { title: 'Pick a challenge', desc: 'Follow the roadmap from the basics, or filter by topic and difficulty.' },
  { title: 'Write and test your solution', desc: 'Use the built-in editor, run tests and ask the AI tutor for a hint.' },
  { title: 'Get reviewed and earn XP', desc: 'Receive a score with detailed feedback, then unlock the next step.' },
];

const Landing = () => (
  <div className="min-h-screen bg-white text-slate-900">
    {/* Header */}
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
        <Link to="/" aria-label="SkillSprint home"><Logo size={36} /></Link>
        <div className="flex items-center gap-2">
          <Link to="/leaderboard" className="hidden sm:inline px-3 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900">Leaderboard</Link>
          <Link to="/login" className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900">Sign in</Link>
          <Link to="/signup" className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">Get started</Link>
        </div>
      </div>
    </header>

    {/* Hero */}
    <section className="bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 lg:pt-24 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.1] tracking-tight">
            Build real skills with challenges and instant AI feedback
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
            Compete across coding, design and writing. Get hints when you are stuck, earn XP as you improve, and get discovered by top companies.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/signup" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors shadow-sm">
              Start for free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/login" className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-semibold transition-colors">
              I already have an account
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            {['Free to start', 'AI tutor included', 'Step-by-step roadmap'].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600" /> {t}</li>
            ))}
          </ul>
        </motion.div>

        {/* Product preview */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-blue-900/5 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" /><span className="w-3 h-3 rounded-full bg-amber-400" /><span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs text-slate-500 font-medium">solution.py</span>
              <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">50 XP</span>
            </div>
            <div className="p-5 font-mono text-sm leading-7">
              <p className="text-slate-400 font-sans text-xs mb-2">Print “Hello, World!” to the console.</p>
              <p><span className="text-slate-400 select-none mr-4">1</span><span className="text-blue-700">print</span><span className="text-slate-700">(</span><span className="text-emerald-700">"Hello, World!"</span><span className="text-slate-700">)</span></p>
            </div>
            <div className="mx-5 mb-5 rounded-xl bg-blue-50 border border-blue-100 p-4 flex gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center flex-shrink-0"><Lightbulb className="w-4 h-4" /></span>
              <div>
                <p className="text-sm font-semibold text-slate-900">AI tutor</p>
                <p className="text-sm text-slate-600 mt-0.5">Text in Python needs quotes. Wrap your message in double quotes and run the tests again.</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 sm:-left-8 bg-white rounded-xl border border-slate-200 shadow-lg px-4 py-3 flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"><Check className="w-5 h-5" /></span>
            <div><p className="text-sm font-bold">All tests passed</p><p className="text-xs text-slate-500">+50 XP earned</p></div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Stats */}
    <section className="border-y border-slate-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          { n: '10K+', l: 'Active students' },
          { n: '500+', l: 'Challenges' },
          { n: '50+', l: 'Partner companies' },
          { n: '1M+', l: 'XP earned' },
        ].map((s) => (
          <div key={s.l}>
            <p className="text-3xl font-extrabold text-blue-700">{s.n}</p>
            <p className="text-sm text-slate-600 mt-1">{s.l}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Features */}
    <section className="bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Learning that is active, measurable and rewarding</h2>
          <p className="mt-4 text-slate-600 text-lg">Passive videos only get you so far. SkillSprint makes you practice, then shows you exactly how to improve.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-md hover:shadow-blue-900/5 transition-all">
              <span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4"><f.icon className="w-5 h-5" /></span>
              <h3 className="font-bold text-lg">{f.title}</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl">How it works</h2>
        <ol className="mt-12 grid md:grid-cols-3 gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative pl-14">
              <span className="absolute left-0 top-0 w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">{i + 1}</span>
              <h3 className="font-bold text-lg">{s.title}</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* CTA */}
    <section className="px-6 pb-20 bg-white">
      <div className="max-w-5xl mx-auto rounded-3xl bg-blue-700 text-white px-8 py-14 sm:px-14 text-center sm:text-left sm:flex items-center justify-between gap-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to start your first challenge?</h2>
          <p className="mt-3 text-blue-100 text-lg">It takes a minute to sign up, and your first step is waiting.</p>
        </div>
        <Link to="/signup" className="mt-8 sm:mt-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-blue-700 font-bold hover:bg-blue-50 transition-colors flex-shrink-0">
          Create free account <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>

    <footer className="border-t border-slate-100 py-8 text-center text-slate-500 text-sm">
      © 2026 SkillSprint
    </footer>
  </div>
);

export default Landing;
