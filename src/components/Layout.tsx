import React from 'react';
import { useAppStore } from '../store/AppContext';
import { t } from '../i18n/translations';
import { Shield, Home, ShieldCheck, FileText, Settings, Key, Target, Globe, KeyRound, Lock } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const { language } = useAppStore();

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'home' },
    { id: 'scanner', icon: ShieldCheck, label: 'scanner' },
    { id: 'password', icon: Key, label: 'password_checker' },
    { id: 'password_gen', icon: KeyRound, label: 'password_gen' },
    { id: 'encryption', icon: Lock, label: 'encryption_sim' },
    { id: 'phishing', icon: Target, label: 'phishing_sim' },
    { id: 'browser', icon: Globe, label: 'browser_privacy' },
    { id: 'tasks', icon: FileText, label: 'security_tasks' },
    { id: 'report', icon: FileText, label: 'report' },
    { id: 'settings', icon: Settings, label: 'settings' }
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row rtl:space-x-reverse relative overflow-hidden">
      <div className="cyber-bg" />
      <div className="grid-pattern" />
      <div className="bg-mesh" />
      
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 glass-panel border-r border-slate-200 dark:border-white/10 rtl:border-l rtl:border-r-0 fixed h-full z-10">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t('app_name', language)}
            {language === 'ar' && <span className="text-cyan-600 dark:text-cyan-400 font-light text-sm ml-2">SecureCheck</span>}
          </span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                currentPage === item.id 
                  ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.1)] dark:shadow-[0_0_10px_rgba(6,182,212,0.2)]' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {t(item.label as any, language)}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 rtl:md:ml-0 rtl:md:mr-64 p-4 md:p-8 pb-24 md:pb-8 relative z-0 min-h-screen overflow-y-auto">
        {children}
      </main>

      {/* Bottom Nav (Mobile) */}
      <nav className="md:hidden fixed bottom-0 w-full glass-panel border-t border-slate-200 dark:border-white/10 z-50 px-2 py-3 flex overflow-x-auto gap-2 safe-area-bottom no-scrollbar">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors min-w-[70px] ${
              currentPage === item.id 
                ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <item.icon className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-medium whitespace-nowrap">{t(item.label as any, language)}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
