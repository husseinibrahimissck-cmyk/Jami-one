import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Users, Plus, Globe, User, Search, Bell, MessageCircle, Sparkles, Clapperboard, Compass } from 'lucide-react';
import { useStore } from '../store';
import { Logo, Avatar } from './ui';

const NAV = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/family', icon: Users, label: 'Family' },
  { to: '/create', icon: Plus, label: 'Create' },
  { to: '/diaspora', icon: Globe, label: 'Diaspora' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function Layout() {
  const { state } = useStore();
  const location = useLocation();
  // Entertainment renders its own full-screen chrome; hide the app header/nav there.
  const immersive = location.pathname === '/entertainment';
  const unreadNotifs = state.notifications.filter((n) => !n.read).length;
  const unreadMsgs = state.conversations.reduce((sum, c) => sum + c.unread, 0);

  return (
    <div className="min-h-screen bg-surface">
      {/* Top bar - mobile */}
      <header className={`lg:hidden sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-brand-purple/5 ${immersive ? 'hidden' : ''}`}>
        <div className="flex items-center justify-between px-4 py-3">
          <Logo size="sm" />
          <div className="flex items-center gap-3">
            <Link to="/search" aria-label="Search" className="p-2 text-brand-ink hover:bg-brand-purple-soft rounded-full transition-colors">
              <Search size={22} />
            </Link>
            <Link to="/notifications" aria-label="Notifications" className="relative p-2 text-brand-ink hover:bg-brand-purple-soft rounded-full transition-colors">
              <Bell size={22} />
              {unreadNotifs > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-brand-orange text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadNotifs}
                </span>
              )}
            </Link>
            <Link to="/messages" aria-label="Messages" className="relative p-2 text-brand-ink hover:bg-brand-purple-soft rounded-full transition-colors">
              <MessageCircle size={22} />
              {unreadMsgs > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-brand-orange text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadMsgs}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - desktop */}
        <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-0 h-screen bg-white border-r border-brand-purple/5 z-40">
          <div className="p-6">
            <Logo />
          </div>
          <nav className="flex-1 px-3 space-y-1">
            {NAV.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                    isActive ? 'bg-brand-purple-soft text-brand-purple' : 'text-brand-inkLight hover:bg-brand-purple-soft/60 hover:text-brand-ink'
                  }`
                }
              >
                <Icon size={20} />
                {label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-brand-purple/5 mt-2 space-y-1">
              {[
                { to: '/messages', icon: MessageCircle, label: 'Messenger', badge: unreadMsgs },
                { to: '/notifications', icon: Bell, label: 'Notifications', badge: unreadNotifs },
                { to: '/entertainment', icon: Clapperboard, label: 'Entertainment' },
                { to: '/discover', icon: Compass, label: 'Discover' },
                { to: '/search', icon: Search, label: 'Search' },
                { to: '/extras', icon: Sparkles, label: 'More' },
                { to: '/settings', icon: User, label: 'Settings' },
              ].map(({ to, icon: Icon, label, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive ? 'bg-brand-purple-soft text-brand-purple' : 'text-brand-inkLight hover:bg-brand-purple-soft/60 hover:text-brand-ink'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon size={20} />
                    {label}
                  </span>
                  {badge ? <span className="w-5 h-5 bg-brand-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center">{badge}</span> : null}
                </NavLink>
              ))}
            </div>
          </nav>
          <div className="p-4">
            <Link to="/profile" className="flex items-center gap-3 p-3 rounded-xl hover:bg-brand-purple-soft/60 transition-colors">
              <Avatar src={state.users.find((u) => u.id === state.currentUserId)?.avatar} name="You" size="w-9 h-9" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-brand-ink truncate">You</p>
                <p className="text-xs text-brand-inkLight truncate">@{state.users.find((u) => u.id === state.currentUserId)?.username}</p>
              </div>
            </Link>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 lg:ml-64 pb-20 lg:pb-8">
          <div className="max-w-xl mx-auto lg:max-w-2xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Bottom nav - mobile */}
      <nav className={`lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-brand-purple/5 ${immersive ? 'hidden' : ''}`} style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex items-center justify-around px-2 py-2">
          {NAV.map(({ to, icon: Icon, label }) => {
            if (to === '/create') {
              return (
                <Link key={to} to={to} aria-label="Create post" className="flex flex-col items-center -mt-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-brand-orange to-brand-orange-dark rounded-2xl flex items-center justify-center shadow-story active:scale-95 transition-transform">
                    <Plus className="text-white" size={28} strokeWidth={2.5} />
                  </div>
                  <span className="text-[10px] font-semibold text-brand-orange mt-0.5">Create</span>
                </Link>
              );
            }
            return (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors ${isActive ? 'text-brand-purple' : 'text-brand-inkLight'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                    <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>{label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
