import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, LayoutDashboard, GraduationCap, Settings, LogOut, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: GraduationCap, label: 'Learning', path: '/learning' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="w-20 lg:w-64 h-screen bg-surface-container-lowest border-r border-outline-variant flex flex-col items-center lg:items-stretch py-8 transition-all duration-300 z-50">
      <div className="px-6 mb-12 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center shadow-lg shadow-primary-container/20">
          <div className="w-5 h-5 bg-white rounded-full animate-pulse" />
        </div>
        <span className="hidden lg:block text-xl font-bold tracking-tight text-on-surface">Trajectory</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-primary-container text-white shadow-lg shadow-primary-container/20" 
                  : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              )
            }
          >
            <item.icon className="w-6 h-6 shrink-0" />
            <span className="hidden lg:block font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-4 mt-auto space-y-4">
        <div className="hidden lg:block p-4 rounded-2xl bg-surface-container-high border border-outline-variant">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-tertiary/20 flex items-center justify-center">
              <User className="w-5 h-5 text-tertiary" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">Professional</p>
              <p className="text-xs text-on-surface-variant truncate">Free Tier</p>
            </div>
          </div>
          <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-secondary rounded-full" />
          </div>
          <p className="text-[10px] mt-2 text-on-surface-variant font-label uppercase tracking-wider">65% Profile Complete</p>
        </div>

        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-error/10 hover:text-error transition-all group">
          <LogOut className="w-6 h-6 shrink-0" />
          <span className="hidden lg:block font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
