import { Link } from 'react-router-dom';
import { Check, Code2, Sparkles, Trophy } from 'lucide-react';
import Logo from './Logo';

// Shared split-screen layout for Login and Signup.
const AuthLayout = ({ children }) => (
  <div className="min-h-screen grid lg:grid-cols-2 bg-white">
    {/* Brand panel */}
    <aside className="hidden lg:flex flex-col justify-between bg-blue-700 text-white p-12 xl:p-16 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-blue-600/60" />
      <div className="absolute -bottom-40 -left-24 w-[26rem] h-[26rem] rounded-full bg-blue-800/60" />

      <Link to="/" className="relative z-10 w-fit"><Logo size={40} light textClass="text-2xl" /></Link>

      <div className="relative z-10 max-w-md">
        <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight">Learn to code step by step. Get unstuck faster.</h1>
        <p className="mt-5 text-blue-100 text-lg leading-relaxed">
          Practice one topic at a time, with an AI tutor that tells you what to try next when you are stuck.
        </p>

        <ul className="mt-8 space-y-4">
          {[
            { icon: Code2, text: 'A topic-wise path, from Hello World onwards' },
            { icon: Sparkles, text: 'AI hints and reviews whenever you get stuck' },
            { icon: Trophy, text: 'Earn XP and climb the leaderboard' },
          ].map((item) => (
            <li key={item.text} className="flex items-center gap-3 text-blue-50">
              <span className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5" /></span>
              {item.text}
            </li>
          ))}
        </ul>
      </div>

      {/* Mini roadmap preview */}
      <div className="tall-only relative z-10 bg-white rounded-2xl p-5 text-slate-900 shadow-xl max-w-md">
        <div className="flex items-center justify-between mb-3">
          <p className="font-bold text-sm">Your roadmap</p>
          <p className="text-xs text-slate-500">1 of 21 steps</p>
        </div>
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-4"><div className="h-full w-[5%] min-w-[24px] bg-blue-600 rounded-full" /></div>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-500 text-emerald-600 flex items-center justify-center"><Check className="w-4 h-4" /></span>
          <span className="flex-1 h-px bg-emerald-300" />
          <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center ring-4 ring-blue-100">2</span>
          <span className="flex-1 h-px bg-slate-200" />
          <span className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 text-slate-400 flex items-center justify-center">3</span>
          <span className="flex-1 h-px bg-slate-200" />
          <span className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 text-slate-400 flex items-center justify-center">4</span>
        </div>
      </div>
    </aside>

    {/* Form panel */}
    <main className="flex flex-col justify-center px-6 py-10 sm:px-12">
      <div className="lg:hidden mb-8"><Link to="/" className="w-fit block"><Logo size={36} /></Link></div>
      <div className="w-full max-w-sm mx-auto">{children}</div>
    </main>
  </div>
);

export default AuthLayout;
