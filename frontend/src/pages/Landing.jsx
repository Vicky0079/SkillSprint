import Logo from '../components/Logo';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Check, Lightbulb, Mail, Route, Gauge, Trophy, Play, Briefcase, GraduationCap, Laptop, Rocket, ChevronRight } from 'lucide-react';

const CONTACT_EMAIL = 'vickylucky00079@gmail.com';
const INSTAGRAM_URL = 'https://www.instagram.com/skillsprint_._/';

// Real content of the platform (21 guided steps in 5 topics, 16 interview questions, 3 hint levels)
const TOPICS = ['Print Statement', 'Variables & Math', 'Conditionals (If/Else)', 'Loops (For)', 'Lists'];

const PROBLEMS = [
  { title: 'Questions that are too hard', desc: 'Many practice sites throw random, difficult problems at someone who has only just learned print().' },
  { title: 'No clear path', desc: 'Topics are mixed together, so beginners never know what to learn after variables.' },
  { title: 'Stuck with no help', desc: 'When the code fails, you are left alone with an error message and no idea what to do next.' },
];

const FEATURES = [
  { icon: Route, title: 'Topic-wise path', desc: 'Start from Hello World and unlock each step only after you pass the previous one.' },
  { icon: Lightbulb, title: 'AI tutor and hints', desc: 'Ask the tutor what to do next. It guides you without handing over the full answer.' },
  { icon: Gauge, title: 'Instant review and score', desc: 'Run tests in the browser, submit, and get a score with feedback on your code.' },
  { icon: Trophy, title: 'XP and leaderboard', desc: 'Earn XP for every challenge you pass and see how you rank against other learners.' },
  { icon: Laptop, title: 'Python and JavaScript', desc: 'Write and run your solution in the built-in editor, in either language.' },
  { icon: Briefcase, title: 'Interview practice', desc: 'When you are ready, try company-style questions and bonus challenges.' },
];

const AUDIENCE = [
  { icon: GraduationCap, title: 'School students', desc: 'Take your first steps in programming with small, friendly challenges.' },
  { icon: Laptop, title: 'College students', desc: 'Build a strong base before moving on to harder problems and interviews.' },
  { icon: Rocket, title: 'Self-learners', desc: 'Anyone who wants to start coding and needs a clear order to follow.' },
];

const STEPS = [
  { title: 'Pick your next step', desc: 'Follow the roadmap one topic at a time, or filter by difficulty.' },
  { title: 'Write and test your code', desc: 'Use the built-in editor and run tests. Stuck? Ask the AI tutor for a hint.' },
  { title: 'Get reviewed and move on', desc: 'Receive a score with feedback, earn XP and unlock the next step.' },
];

const STATS = [
  { n: '21', l: 'Guided steps' },
  { n: '5', l: 'Core topics' },
  { n: '3', l: 'Levels of AI hints' },
  { n: '16', l: 'Interview questions' },
];

const InstagramIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

const Landing = () => (
  <div className="min-h-screen bg-white text-slate-900">
    {/* Header */}
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
        <Link to="/" aria-label="SkillSprint home"><Logo size={36} /></Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <a href="#how-it-works" className="hidden md:inline px-3 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900">How it works</a>
          <a href="#contact" className="hidden md:inline px-3 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900">Contact</a>
          <Link to="/login" className="px-3 sm:px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900">Sign in</Link>
          <Link to="/signup" className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">Get started</Link>
        </div>
      </div>
    </header>

    {/* Hero */}
    <section className="bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 lg:pt-24 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-5">
            <Sparkles className="w-4 h-4" /> Built for beginners
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.1] tracking-tight">
            Learn to code step by step, from Hello World to real problems
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
            SkillSprint teaches programming one topic at a time. When you get stuck, an AI tutor tells you what to try next, so you keep moving instead of giving up.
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
            {['Free to start', 'AI tutor included', 'Python and JavaScript'].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-600" /> {t}</li>
            ))}
          </ul>
        </motion.div>

        {/* Product preview */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative pb-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-blue-900/5 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" /><span className="w-3 h-3 rounded-full bg-amber-400" /><span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs text-slate-500 font-medium">solution.py</span>
              <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">Step 1 · Hello World</span>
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
          <div className="absolute -bottom-6 right-6 bg-white rounded-xl border border-slate-200 shadow-lg px-4 py-3 flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"><Check className="w-5 h-5" /></span>
            <div><p className="text-sm font-bold">All tests passed</p><p className="text-xs text-slate-500">Next step unlocked</p></div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Real numbers */}
    <section className="border-y border-slate-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s) => (
          <div key={s.l}>
            <p className="text-3xl font-extrabold text-blue-700">{s.n}</p>
            <p className="text-sm text-slate-600 mt-1">{s.l}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Problem */}
    <section className="bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Most beginners quit because they do not know what to do next</h2>
          <p className="mt-4 text-slate-600 text-lg">Learning to code is hard enough. Practice should not make it harder.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {PROBLEMS.map((p, i) => (
            <div key={p.title} className="bg-white rounded-2xl border border-slate-200 p-6">
              <span className="w-9 h-9 rounded-full bg-red-50 text-red-600 font-bold flex items-center justify-center mb-4">{i + 1}</span>
              <h3 className="font-bold text-lg">{p.title}</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Learning path */}
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">One clear path, one topic at a time</h2>
          <p className="mt-4 text-slate-600 text-lg">First you print Hello World. Then you learn variables, and only then do you practice questions on them.</p>
        </div>
        <ol className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3">
          {TOPICS.map((t, i) => (
            <li key={t} className="flex items-center gap-2 sm:gap-3">
              <span className="flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-800 font-semibold text-sm rounded-xl px-4 py-2.5">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">{i + 1}</span> {t}
              </span>
              {i < TOPICS.length - 1 && <ChevronRight className="w-4 h-4 text-slate-400" />}
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Features */}
    <section className="bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl">Everything you need to practice and improve</h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

    {/* Audience */}
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl">Who SkillSprint is for</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {AUDIENCE.map((a) => (
            <div key={a.title} className="rounded-2xl border border-slate-200 p-6">
              <span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4"><a.icon className="w-5 h-5" /></span>
              <h3 className="font-bold text-lg">{a.title}</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section id="how-it-works" className="bg-slate-50 scroll-mt-16">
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
    <section className="px-6 py-20 bg-white">
      <div className="max-w-5xl mx-auto rounded-3xl bg-blue-700 text-white px-8 py-14 sm:px-14 text-center sm:text-left sm:flex items-center justify-between gap-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to write your first line of code?</h2>
          <p className="mt-3 text-blue-100 text-lg">Sign up in a minute. Your first step is waiting.</p>
        </div>
        <Link to="/signup" className="mt-8 sm:mt-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-blue-700 font-bold hover:bg-blue-50 transition-colors flex-shrink-0">
          Create free account <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>

    {/* Contact / footer */}
    <footer id="contact" className="border-t border-slate-200 bg-slate-50 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <Logo size={34} />
          <p className="text-sm text-slate-600 mt-4 max-w-xs leading-relaxed">A beginner-first coding platform with a topic-wise path and an AI tutor that helps when you are stuck.</p>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2.5 text-slate-700 hover:text-blue-700 transition-colors">
                <Mail className="w-5 h-5 text-blue-600" /> {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-slate-700 hover:text-blue-700 transition-colors">
                <InstagramIcon className="w-5 h-5 text-blue-600" /> @skillsprint_._ on Instagram
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 mb-4">Get started</h3>
          <ul className="space-y-3 text-sm text-slate-700">
            <li><Link to="/signup" className="hover:text-blue-700 transition-colors">Create an account</Link></li>
            <li><Link to="/login" className="hover:text-blue-700 transition-colors">Sign in</Link></li>
            <li><a href="#how-it-works" className="hover:text-blue-700 transition-colors">How it works</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-slate-500 text-sm">© 2026 SkillSprint. All rights reserved.</div>
    </footer>
  </div>
);

export default Landing;
