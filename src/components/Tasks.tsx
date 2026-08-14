import React from 'react';
import { useAppStore } from '../store/AppContext';
import { FileText, CheckCircle2, Circle } from 'lucide-react';
import { motion } from 'framer-motion';

const defaultTasks = [
  { id: 't1', ar: 'تفعيل المصادقة الثنائية (2FA) لحساب البريد الإلكتروني', en: 'Enable 2FA for primary email' },
  { id: 't2', ar: 'تغيير كلمة مرور جهاز التوجيه (الراوتر) الافتراضية', en: 'Change default router password' },
  { id: 't3', ar: 'مراجعة الأذونات الممنوحة للتطبيقات في الهاتف', en: 'Review app permissions on smartphone' },
  { id: 't4', ar: 'أخذ نسخة احتياطية للملفات الهامة', en: 'Backup important files' },
  { id: 't5', ar: 'تحديث نظام التشغيل والمتصفح لآخر إصدار', en: 'Update OS and browser to latest version' },
];

export function Tasks() {
  const { language, checklist, toggleChecklist } = useAppStore();

  const completedCount = defaultTasks.filter(t => checklist[t.id]).length;
  const progress = (completedCount / defaultTasks.length) * 100;

  return (
    <div className="max-w-3xl mx-auto w-full space-y-8">
      <div className="flex items-center gap-3 mb-4">
        <FileText className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {language === 'ar' ? 'المهام الأمنية' : 'Security Tasks'}
        </h2>
      </div>

      <div className="glass-card p-6 mb-8">
        <div className="flex justify-between items-end mb-2">
          <div>
            <p className="text-slate-600 dark:text-slate-400 font-medium">
              {language === 'ar' ? 'مستوى الإنجاز' : 'Completion Level'}
            </p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {completedCount} / {defaultTasks.length}
            </h3>
          </div>
          <span className="text-cyan-600 dark:text-cyan-400 font-bold text-xl">{Math.round(progress)}%</span>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden border border-slate-300 dark:border-white/10">
          <motion.div 
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {defaultTasks.map(task => {
          const isDone = checklist[task.id];
          return (
            <div 
              key={task.id}
              onClick={() => toggleChecklist(task.id)}
              className={`glass-card p-4 flex items-center gap-4 cursor-pointer transition-all border ${
                isDone 
                  ? 'border-green-500/50 bg-green-50/50 dark:bg-green-500/10' 
                  : 'border-slate-200 dark:border-white/10 hover:border-cyan-500/50'
              }`}
            >
              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-400 dark:text-slate-500" />
                )}
              </div>
              <p className={`font-medium transition-all ${isDone ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
                {task[language]}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
