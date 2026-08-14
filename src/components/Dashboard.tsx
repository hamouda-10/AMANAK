import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/AppContext';
import { t } from '../i18n/translations';
import { Shield, ShieldCheck, ArrowRight, ArrowLeft, Lightbulb, Target, Globe, FileText, KeyRound, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const arTips = [
  "استخدم كلمة مرور مختلفة لكل حساب مهم.",
  "فعّل المصادقة الثنائية على جميع حساباتك الأساسية.",
  "لا تضغط على الروابط المشبوهة أو تفتح مرفقات من مرسلين مجهولين.",
  "حدّث أجهزتك وتطبيقاتك باستمرار لسد الثغرات الأمنية.",
  "احتفظ بنسخ احتياطية دورية من ملفاتك المهمة."
];

const enTips = [
  "Use a different password for each important account.",
  "Enable Two-Factor Authentication on all primary accounts.",
  "Do not click suspicious links or open attachments from unknown senders.",
  "Keep your devices and apps updated to patch security vulnerabilities.",
  "Keep regular backups of your important files."
];

export function Dashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { language, history, theme } = useAppStore();
  const [tipIndex, setTipIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % 5);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentTip = language === 'ar' ? arTips[tipIndex] : enTips[tipIndex];

  const latestResult = history[0];
  const score = latestResult?.overallScore || 0;

  const getScoreColor = (s: number) => {
    if (s < 40) return 'text-red-600 dark:text-red-500';
    if (s < 60) return 'text-yellow-600 dark:text-yellow-500';
    if (s < 75) return 'text-cyan-600 dark:text-cyan-400';
    if (s < 90) return 'text-blue-600 dark:text-blue-400';
    return 'text-green-600 dark:text-green-400';
  };
  
  const getScoreStroke = (s: number) => {
    if (s < 40) return 'stroke-red-500';
    if (s < 60) return 'stroke-yellow-500';
    if (s < 75) return 'stroke-cyan-500';
    if (s < 90) return 'stroke-blue-500';
    return 'stroke-green-500';
  };

  const getScoreStatus = (s: number) => {
    if (s === 0) return t('start_check', language);
    if (s < 40) return t('critical', language);
    if (s < 60) return t('weak', language);
    if (s < 75) return t('moderate', language);
    if (s < 90) return t('good', language);
    return t('excellent', language);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Hero Section */}
      <section className="glass-card p-8 flex flex-col md:flex-row justify-between items-center bg-gradient-to-l from-cyan-50/50 to-transparent dark:from-cyan-950/20 dark:to-transparent border-cyan-200 dark:border-white/10">
        <div className="text-center md:text-start rtl:md:text-right">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            {t('app_desc', language)}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl">
            {t('app_subtitle', language)}
          </p>
          <div className="flex gap-4 mt-8 justify-center md:justify-start">
            <button
              onClick={() => onNavigate('scanner')}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 rounded-lg shadow-lg dark:shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2 transition-all"
            >
              {latestResult ? t('start_new', language) : t('start_check', language)}
              {language === 'ar' ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </button>
            {latestResult && (
              <button
                onClick={() => onNavigate('report')}
                className="border border-slate-300 hover:bg-slate-100 text-slate-800 dark:border-white/20 dark:hover:bg-white/5 dark:text-white font-medium px-8 py-3 rounded-lg flex items-center gap-2 transition-all"
              >
                {t('history', language)}
              </button>
            )}
          </div>
        </div>
        <div className="hidden md:block w-48 h-48 opacity-10 dark:opacity-20">
          <Shield className="w-full h-full text-cyan-600 dark:text-cyan-500" />
        </div>
      </section>

      {/* Main Stats (if exists) */}
      {latestResult && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8 col-span-1 md:col-span-1 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" className="stroke-slate-200 dark:stroke-white/5" strokeWidth="8" />
                <motion.circle
                  initial={{ strokeDashoffset: 283 }}
                  animate={{ strokeDashoffset: 283 - (283 * score) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  cx="50" cy="50" r="45" fill="none" strokeWidth="8"
                  strokeDasharray="283"
                  className={`${getScoreStroke(score)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-4xl font-black ${getScoreColor(score)} neon-glow-cyan`}>{score}%</span>
                <span className="text-[10px] text-cyan-700 dark:text-cyan-400 uppercase tracking-widest font-bold">{t('security_score', language)}</span>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{getScoreStatus(score)}</h3>
            </div>
          </div>

          <div className="glass-card p-6 col-span-1 md:col-span-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-slate-200 dark:border-white/5 pb-2">
              {t('history', language)}
            </h4>
            {history.length > 1 ? (
              <div className="space-y-4">
                {history.slice(0, 3).map((h, i) => (
                  <div key={h.id} className="flex justify-between items-center p-4 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/5">
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{new Date(h.date).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`font-bold ${getScoreColor(h.overallScore)}`}>{h.overallScore}%</span>
                      {i < history.length - 1 && (
                        <span className={`text-sm font-bold ${h.overallScore >= history[i+1].overallScore ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {h.overallScore >= history[i+1].overallScore ? '+' : ''}{h.overallScore - history[i+1].overallScore}%
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500">{t('no_history', language)}</p>
            )}
          </div>
        </section>
      )}

      {/* Modern Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        <div onClick={() => onNavigate('password')} className="glass-card p-5 cursor-pointer hover:border-cyan-500/50 transition-colors group flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-cyan-100 dark:bg-cyan-500/10 rounded-lg text-cyan-700 dark:text-cyan-400 group-hover:bg-cyan-200 dark:group-hover:bg-cyan-500/20 transition-colors">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors text-sm">{t('password_checker', language)}</h3>
          </div>
        </div>

        <div onClick={() => onNavigate('password_gen')} className="glass-card p-5 cursor-pointer hover:border-orange-500/50 transition-colors group flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-100 dark:bg-orange-500/10 rounded-lg text-orange-700 dark:text-orange-400 group-hover:bg-orange-200 dark:group-hover:bg-orange-500/20 transition-colors">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors text-sm">{t('password_gen', language)}</h3>
          </div>
        </div>

        <div onClick={() => onNavigate('encryption')} className="glass-card p-5 cursor-pointer hover:border-purple-500/50 transition-colors group flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 dark:bg-purple-500/10 rounded-lg text-purple-700 dark:text-purple-400 group-hover:bg-purple-200 dark:group-hover:bg-purple-500/20 transition-colors">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors text-sm">{t('encryption_sim', language)}</h3>
          </div>
        </div>

        <div onClick={() => onNavigate('phishing')} className="glass-card p-5 cursor-pointer hover:border-indigo-500/50 transition-colors group flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-500/10 rounded-lg text-indigo-700 dark:text-indigo-400 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-500/20 transition-colors">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-sm">{t('phishing_sim', language)}</h3>
          </div>
        </div>

        <div onClick={() => onNavigate('browser')} className="glass-card p-5 cursor-pointer hover:border-blue-500/50 transition-colors group flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 dark:bg-blue-500/10 rounded-lg text-blue-700 dark:text-blue-400 group-hover:bg-blue-200 dark:group-hover:bg-blue-500/20 transition-colors">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-sm">{t('browser_privacy', language)}</h3>
          </div>
        </div>

        <div onClick={() => onNavigate('tasks')} className="glass-card p-5 cursor-pointer hover:border-emerald-500/50 transition-colors group flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-500/10 rounded-lg text-emerald-700 dark:text-emerald-400 group-hover:bg-emerald-200 dark:group-hover:bg-emerald-500/20 transition-colors">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors text-sm">{t('security_tasks', language)}</h3>
          </div>
        </div>

      </div>

      {/* Rotating Tips */}
      <div className="glass-card p-6 bg-cyan-50 border-cyan-200 dark:bg-cyan-900/10 dark:border-cyan-500/20 flex flex-col justify-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 shrink-0 rounded-full border-2 border-cyan-400 dark:border-cyan-500/30 flex items-center justify-center bg-white dark:bg-transparent shadow-sm">
            <Lightbulb className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div className="flex-1 overflow-hidden">
            <span className="text-cyan-700 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider mb-1 block">
              {language === 'ar' ? 'نصيحة اليوم' : 'Tip of the day'}
            </span>
            <AnimatePresence mode="wait">
              <motion.p
                key={tipIndex}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="font-medium text-slate-800 dark:text-slate-300 text-sm m-0 leading-relaxed"
              >
                {currentTip}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

    </div>
  );
}
