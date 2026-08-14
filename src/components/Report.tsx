import React from 'react';
import { useAppStore } from '../store/AppContext';
import { t } from '../i18n/translations';
import { ShieldCheck, AlertOctagon, AlertTriangle, Info } from 'lucide-react';
import { categories } from '../data/questions';

export function Report() {
  const { language, history } = useAppStore();
  const latest = history[0];

  if (!latest) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <Info className="w-16 h-16 text-slate-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">{t('no_history', language)}</h2>
        <p className="text-slate-600 dark:text-slate-400">{t('app_subtitle', language)}</p>
      </div>
    );
  }

  const catScores = latest.categories;
  const strong = Object.keys(catScores).filter(k => catScores[k] >= 75);
  const medium = Object.keys(catScores).filter(k => catScores[k] >= 40 && catScores[k] < 75);
  const weak = Object.keys(catScores).filter(k => catScores[k] < 40);

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">{t('report', language)}</h2>
        <p className="text-slate-600 dark:text-slate-400">{new Date(latest.date).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', { dateStyle: 'full' })}</p>
      </div>

      <div className="glass-card p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-start rtl:md:text-right">
          <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">{t('security_score', language)}</h3>
          <p className="text-5xl font-extrabold text-cyan-600 dark:text-cyan-400 neon-glow-cyan">{latest.overallScore}%</p>
        </div>
        <div className="flex-1 w-full">
          {/* Simple distribution bar */}
          <div className="h-4 w-full bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-full overflow-hidden flex">
            <div className="h-full bg-green-500 dark:bg-green-400 dark:shadow-[0_0_10px_rgba(74,222,128,0.5)]" style={{ width: `${(strong.length / categories.length) * 100}%` }} />
            <div className="h-full bg-yellow-500 dark:bg-yellow-400 dark:shadow-[0_0_10px_rgba(250,204,21,0.5)]" style={{ width: `${(medium.length / categories.length) * 100}%` }} />
            <div className="h-full bg-red-500 dark:bg-red-400 dark:shadow-[0_0_10px_rgba(248,113,113,0.5)]" style={{ width: `${(weak.length / categories.length) * 100}%` }} />
          </div>
          <div className="flex justify-between mt-2 text-sm font-semibold">
            <span className="text-green-600 dark:text-green-400">{strong.length} {t('strong_areas', language)}</span>
            <span className="text-yellow-600 dark:text-yellow-400">{medium.length} {t('needs_attention', language)}</span>
            <span className="text-red-600 dark:text-red-400">{weak.length} {t('critical_issues', language)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strong */}
        {strong.length > 0 && (
          <div className="glass-card p-6 border-t-4 border-t-green-500 dark:border-t-green-400">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('strong_areas', language)}</h3>
            </div>
            <ul className="space-y-3">
              {strong.map(k => (
                <li key={k} className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                  <span>{t(k as any, language)}</span>
                  <span className="text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-400/10 px-2 py-0.5 rounded">{catScores[k]}%</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Needs Attention */}
        {medium.length > 0 && (
          <div className="glass-card p-6 border-t-4 border-t-yellow-500 dark:border-t-yellow-400">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('needs_attention', language)}</h3>
            </div>
            <ul className="space-y-3">
              {medium.map(k => (
                <li key={k} className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                  <span>{t(k as any, language)}</span>
                  <span className="text-yellow-700 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-400/10 px-2 py-0.5 rounded">{catScores[k]}%</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Critical */}
        {weak.length > 0 && (
          <div className="glass-card p-6 border-t-4 border-t-red-500 dark:border-t-red-400 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <AlertOctagon className="w-6 h-6 text-red-600 dark:text-red-400" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('critical_issues', language)}</h3>
            </div>
            <ul className="space-y-3">
              {weak.map(k => (
                <li key={k} className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                  <span>{t(k as any, language)}</span>
                  <span className="text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-400/10 px-2 py-0.5 rounded">{catScores[k]}%</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
