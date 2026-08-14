import React, { useState } from 'react';
import { useAppStore } from '../store/AppContext';
import { t } from '../i18n/translations';
import { Settings as SettingsIcon, Globe, Moon, Sun, Monitor, Trash2, AlertTriangle, ShieldCheck } from 'lucide-react';

export function Settings() {
  const { language, theme, setLanguage, setTheme, resetData, loadDemo } = useAppStore();
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="max-w-3xl mx-auto w-full space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <SettingsIcon className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{t('settings', language)}</h2>
      </div>

      {/* Language */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{t('language', language)}</h3>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setLanguage('ar')}
            className={`px-6 py-3 rounded-xl border font-bold transition-all ${language === 'ar' ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-400/10 text-cyan-700 dark:text-cyan-400 dark:shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:bg-cyan-50 dark:hover:bg-cyan-500/5'}`}
          >
            العربية
          </button>
          <button 
            onClick={() => setLanguage('en')}
            className={`px-6 py-3 rounded-xl border font-bold transition-all ${language === 'en' ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-400/10 text-cyan-700 dark:text-cyan-400 dark:shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:bg-cyan-50 dark:hover:bg-cyan-500/5'}`}
          >
            English
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="glass-card p-6 border-red-500/20 bg-red-50 dark:bg-red-950/10">
        <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-4">{t('reset_data', language)}</h3>
        
        {!showConfirm ? (
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setShowConfirm(true)}
              className="flex items-center gap-2 bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-500/30 px-6 py-3 rounded-xl font-bold hover:bg-red-200 dark:hover:bg-red-500/30 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              {t('reset_data', language)}
            </button>
            <button 
              onClick={loadDemo}
              className="flex items-center gap-2 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-white/10 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            >
              <ShieldCheck className="w-5 h-5" />
              {t('demo_mode', language)}
            </button>
          </div>
        ) : (
          <div className="bg-red-100 dark:bg-red-950/30 p-4 rounded-xl border border-red-200 dark:border-red-500/30">
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0" />
              <p className="text-red-800 dark:text-red-300 font-medium">{t('reset_warning', language)}</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => {
                  resetData();
                  setShowConfirm(false);
                }}
                className="bg-red-600 hover:bg-red-500 dark:bg-red-500 text-white px-6 py-2 rounded-lg font-bold dark:hover:bg-red-400 transition-colors"
              >
                {t('confirm', language)}
              </button>
              <button 
                onClick={() => setShowConfirm(false)}
                className="bg-slate-200 hover:bg-slate-300 dark:bg-white/10 dark:text-white px-6 py-2 rounded-lg font-bold dark:hover:bg-white/20 transition-colors text-slate-800"
              >
                {t('cancel', language)}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center pt-8">
        <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          {t('disclaimer', language)}
        </p>
      </div>
    </div>
  );
}
