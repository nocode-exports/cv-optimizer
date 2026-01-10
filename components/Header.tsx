
import React from 'react';
import { LucideLayout, LucideZap, LucideShieldCheck } from 'lucide-react';
import { SubscriptionTier } from '../types';

interface HeaderProps {
  activePage: string;
  setActivePage: (page: string) => void;
  tier: SubscriptionTier;
}

const Header: React.FC<HeaderProps> = ({ activePage, setActivePage, tier }) => {
  return (
    <header className="bg-white border-b border-indigo-50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setActivePage('landing')}>
          <div className="bg-indigo-600 p-1.5 rounded-lg shadow-lg shadow-indigo-100 group-hover:scale-105 transition-transform">
            <LucideLayout className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600">
            CV Optimizer <span className="text-indigo-600">Pro</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => setActivePage('dashboard')} 
            className={`text-sm font-bold tracking-tight transition-all ${activePage === 'dashboard' ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActivePage('admin')} 
            className={`text-sm font-bold tracking-tight transition-all ${activePage === 'admin' ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`}
          >
            Admin
          </button>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50/50 rounded-full border border-indigo-100">
            {tier === SubscriptionTier.PRO ? (
              <LucideZap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            ) : (
              <LucideShieldCheck className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{tier} Access</span>
          </div>
        </nav>

        <div className="flex items-center gap-4">
           {tier === SubscriptionTier.FREE && (
             <button 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-100"
              onClick={() => setActivePage('dashboard')}
            >
              Go Pro
            </button>
           )}
        </div>
      </div>
    </header>
  );
};

export default Header;
