import React, { useEffect, useState } from 'react';
import { useAppStore } from '../store/AppContext';
import { Globe, Monitor, ShieldAlert, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export function BrowserPrivacy() {
  const { language } = useAppStore();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    setData({
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform || 'Unknown',
      cookies: navigator.cookieEnabled ? 'Enabled' : 'Disabled',
      screen: `${window.screen.width}x${window.screen.height}`,
      dnt: navigator.doNotTrack === '1' ? 'Enabled' : 'Disabled/Not Set',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
  }, []);

  if (!data) return null;

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8">
      <div className="flex items-center gap-3 mb-8">
        <Globe className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {language === 'ar' ? 'فحص بصمة المتصفح (Browser Fingerprint)' : 'Browser Fingerprint Check'}
        </h2>
      </div>

      <div className="bg-blue-50 dark:bg-cyan-900/10 border border-blue-200 dark:border-cyan-500/20 p-6 rounded-xl flex gap-4 items-start">
        <ShieldAlert className="w-6 h-6 text-blue-600 dark:text-cyan-400 shrink-0 mt-1" />
        <div>
          <h3 className="font-bold text-blue-900 dark:text-cyan-100 mb-2">
            {language === 'ar' ? 'ما هي بصمة المتصفح؟' : 'What is Browser Fingerprinting?'}
          </h3>
          <p className="text-blue-800 dark:text-slate-300 text-sm leading-relaxed">
            {language === 'ar' 
              ? 'هذه هي البيانات التي يرسلها متصفحك تلقائياً لأي موقع تزوره دون الحاجة لإذنك. يمكن استخدام هذه المعلومات لتتبع هويتك عبر الإنترنت حتى إذا كنت تستخدم التصفح الخفي.'
              : 'This is the data your browser automatically sends to any website you visit without needing your permission. It can be used to track you online even in incognito mode.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay: 0.1}} className="glass-card p-4">
          <div className="flex items-center gap-2 mb-1 text-slate-500 dark:text-slate-400 text-sm">
            <Monitor className="w-4 h-4" /> 
            {language === 'ar' ? 'نظام التشغيل والمتصفح' : 'OS & Browser (User Agent)'}
          </div>
          <p className="font-mono text-sm text-slate-800 dark:text-white break-words">{data.userAgent}</p>
        </motion.div>

        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay: 0.2}} className="glass-card p-4">
          <div className="flex items-center gap-2 mb-1 text-slate-500 dark:text-slate-400 text-sm">
            <Cpu className="w-4 h-4" /> 
            {language === 'ar' ? 'دقة الشاشة' : 'Screen Resolution'}
          </div>
          <p className="font-mono text-sm text-slate-800 dark:text-white">{data.screen}</p>
        </motion.div>

        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay: 0.3}} className="glass-card p-4">
          <div className="flex items-center gap-2 mb-1 text-slate-500 dark:text-slate-400 text-sm">
            <Globe className="w-4 h-4" /> 
            {language === 'ar' ? 'المنطقة الزمنية' : 'Timezone'}
          </div>
          <p className="font-mono text-sm text-slate-800 dark:text-white">{data.timezone}</p>
        </motion.div>

        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay: 0.4}} className="glass-card p-4">
          <div className="flex items-center gap-2 mb-1 text-slate-500 dark:text-slate-400 text-sm">
            <ShieldAlert className="w-4 h-4" /> 
            {language === 'ar' ? 'حالة عدم التتبع (Do Not Track)' : 'Do Not Track Status'}
          </div>
          <p className={`font-mono text-sm font-bold ${data.dnt === 'Enabled' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {data.dnt}
          </p>
        </motion.div>
      </div>

    </div>
  );
}
