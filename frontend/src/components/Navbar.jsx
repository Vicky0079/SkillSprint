import { useContext } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Trophy, BookOpen, Plus, LogOut, LayoutDashboard, Zap, Briefcase, Gift, Crown } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const links = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
    { path: '/my-submissions', icon: BookOpen, label: 'Submissions' },
    ...(user?.role !== 'COMPANY' ? [
      { path: '/interview', icon: Briefcase, label: 'Interview Prep' },
      { path: '/earn', icon: Gift, label: 'Earn' },
    ] : []),
  ];

  const linkClass = (path) =>
    `flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
      isActive(path) ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;

  const canCreate = user?.role === 'COMPANY' || user?.role === 'ADMIN';

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center gap-4">
        <Link to="/dashboard" aria-label="SkillSprint home"><Logo size={36} /></Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link key={link.path} to={link.path} className={linkClass(link.path)}>
              <link.icon className="w-4 h-4" />
              {link.label}
            </Link>
          ))}
          {canCreate && (
            <Link to="/create-challenge" className="ml-2 flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" /> Create challenge
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          {user?.role !== 'COMPANY' && (
            user?.isPremium ? (
              <Link to="/premium" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold" title="Premium is active">
                <Crown className="w-4 h-4" /> Premium
              </Link>
            ) : (
              <Link to="/premium" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 text-xs font-bold hover:from-amber-300 hover:to-amber-400 transition-colors">
                <Crown className="w-4 h-4" /> Upgrade
              </Link>
            )
          )}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-bold text-slate-800">{user?.xp ?? 0} XP</span>
          </div>
          <div className="text-right hidden lg:block leading-tight">
            <p className="text-sm font-bold text-slate-900">{user?.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role?.toLowerCase()}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-sm">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <button onClick={handleLogout} className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Log out" aria-label="Log out">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile links */}
      <div className="md:hidden border-t border-slate-100 px-4 py-2 flex gap-1 overflow-x-auto">
        {links.map((link) => (
          <Link key={link.path} to={link.path} className={linkClass(link.path)}>
            <link.icon className="w-4 h-4" />
            {link.label}
          </Link>
        ))}
        {canCreate && (
          <Link to="/create-challenge" className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 whitespace-nowrap">
            <Plus className="w-4 h-4" /> Create
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
