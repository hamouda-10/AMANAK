import React, { useState } from 'react';
import { useAppStore } from '../store/AppContext';
import { t } from '../i18n/translations';
import { questions, categories } from '../data/questions';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, ChevronLeft, Shield } from 'lucide-react';

export function Scanner({ onComplete }: { onComplete: () => void }) {
  const { language, addResult } = useAppStore();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | boolean>>({});

  const q = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  const handleAnswer = (answer: string | boolean) => {
    const newAnswers = { ...answers, [q.id]: answer };
    setAnswers(newAnswers);
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        finishScan(newAnswers);
      }
    }, 400);
  };

  const finishScan = (finalAnswers: Record<string, string | boolean>) => {
    // Calculate Score
    let totalScore = 0;
    let maxPossibleScore = 0;
    const catScores: Record<string, {score: number, max: number}> = {};

    categories.forEach(c => {
      catScores[c.id] = { score: 0, max: 0 };
    });

    questions.forEach(question => {
      const answer = finalAnswers[question.id];
      let points = 0;
      let qMax = 0;

      if (question.type === 'boolean') {
        qMax = question.points || 0;
        if (answer === true) points = qMax;
      } else if (question.type === 'choice' || question.type === 'phishing') {
        const maxOpt = Math.max(...(question.options?.map(o => o.points) || [0]));
        qMax = maxOpt;
        const selectedOpt = question.options?.find(o => o.id === answer);
        if (selectedOpt) points = selectedOpt.points;
      }

      totalScore += points;
      maxPossibleScore += qMax;
      
      if (catScores[question.categoryId]) {
        catScores[question.categoryId].score += points;
        catScores[question.categoryId].max += qMax;
      }
    });

    const overallScore = maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;
    const finalCatScores: Record<string, number> = {};
    
    Object.keys(catScores).forEach(cat => {
      const cs = catScores[cat];
      finalCatScores[cat] = cs.max > 0 ? Math.round((cs.score / cs.max) * 100) : 100;
    });

    addResult({
      id: Date.now().toString(),
      date: Date.now(),
      overallScore,
      categories: finalCatScores,
    });
    
    onComplete();
  };

  return (
    <div className="max-w-3xl mx-auto w-full">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-cyan-700 dark:text-cyan-400 mb-2 font-semibold">
          <span>{t(q.categoryId as any, language)}</span>
          <span>{currentQuestionIndex + 1} / {questions.length}</span>
        </div>
        <div className="h-2 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden border border-slate-300 dark:border-white/10">
          <motion.div 
            className="h-full bg-cyan-500 rounded-full shadow-none dark:shadow-[0_0_10px_rgba(6,182,212,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: language === 'ar' ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: language === 'ar' ? 20 : -20 }}
          className="glass-card p-6 md:p-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-snug text-slate-900 dark:text-white">
            {q.question[language]}
          </h2>

          <div className="space-y-4">
            {q.type === 'boolean' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => handleAnswer(true)}
                  className={`p-4 rounded-xl border text-lg font-semibold transition-all ${answers[q.id] === true ? 'border-green-500 bg-green-50 dark:bg-green-400/10 text-green-700 dark:text-green-400 dark:shadow-[0_0_15px_rgba(74,222,128,0.2)]' : 'border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:bg-cyan-50 dark:hover:bg-cyan-500/5'}`}
                >
                  {t('yes', language)}
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className={`p-4 rounded-xl border text-lg font-semibold transition-all ${answers[q.id] === false ? 'border-red-500 bg-red-50 dark:bg-red-400/10 text-red-700 dark:text-red-400 dark:shadow-[0_0_15px_rgba(248,113,113,0.2)]' : 'border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:bg-cyan-50 dark:hover:bg-cyan-500/5'}`}
                >
                  {t('no', language)}
                </button>
              </div>
            )}

            {(q.type === 'choice' || q.type === 'phishing') && q.options && (
              <div className="space-y-3">
                {q.options.map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => handleAnswer(opt.id)}
                    className={`w-full text-start p-4 rounded-xl border text-lg font-medium transition-all flex items-center justify-between ${answers[q.id] === opt.id ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-400/10 text-cyan-700 dark:text-cyan-400 dark:shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 hover:bg-cyan-50 dark:hover:bg-cyan-500/5'}`}
                  >
                    {opt.label[language]}
                    {answers[q.id] === opt.id && <CheckCircle2 className="w-6 h-6" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
          disabled={currentQuestionIndex === 0}
          className="px-6 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2 transition-colors border border-transparent hover:border-slate-300 dark:hover:border-white/10"
        >
          {language === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          {t('back', language)}
        </button>
        
        {/* We can optionally have a skip button, but for scoring it's better to require answers or treat skip as 0 */}
      </div>
    </div>
  );
}
