import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Shield, ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';
import { useAppStore } from '../store/AppContext';
import { t } from '../i18n/translations';
import { motion } from 'framer-motion';

export function PasswordChecker() {
  const { language } = useAppStore();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState(0);
  const [feedback, setFeedback] = useState<{type: 'success'|'warning'|'error', text: string}[]>([]);
  const [breach, setBreach] = useState<{status:'idle'|'checking'|'safe'|'found'|'error', count?:number}>({status:'idle'});

  useEffect(() => {
    let score = 0;
    const checks: {type: 'success'|'warning'|'error', text: string}[] = [];

    if (!password) {
      setStrength(0);
      setFeedback([]);
      return;
    }

    if (password.length > 8) score += 20;
    else checks.push({ type: 'error', text: t('too_short', language) });

    if (password.length >= 12) score += 10;
    
    if (/[A-Z]/.test(password)) score += 20;
    if (/[a-z]/.test(password)) score += 10;
    if (/[0-9]/.test(password)) score += 20;
    else checks.push({ type: 'warning', text: t('add_numbers', language) });

    if (/[^A-Za-z0-9]/.test(password)) score += 20;
    else checks.push({ type: 'warning', text: t('add_symbols', language) });

    if (score >= 80) checks.push({ type: 'success', text: t('good_complexity', language) });

    setStrength(Math.min(100, score));
    setFeedback(checks);
  }, [password, language]);

  useEffect(() => {
    if (password.length < 4) {
      setBreach({ status: 'idle' });
      return;
    }
    let cancelled = false;
    setBreach({ status: 'checking' });
    const timer = setTimeout(async () => {
      try {
        const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(password));
        const hash = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
        const prefix = hash.slice(0, 5);
        const suffix = hash.slice(5);
        const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
        if (!res.ok) throw new Error('hibp ' + res.status);
        const text = await res.text();
        const hit = text.split('\n').map(l => l.trim().split(':')).find(([s]) => s === suffix);
        if (cancelled) return;
        setBreach(hit ? { status: 'found', count: parseInt(hit[1], 10) } : { status: 'safe' });
      } catch {
        if (!cancelled) setBreach({ status: 'error' });
      }
    }, 700);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [password]);

  const getStrengthColor = () => {
    if (strength < 40) return 'bg-red-500 shadow-none dark:shadow-[0_0_10px_rgba(239,68,68,0.5)]';
    if (strength < 70) return 'bg-yellow-500 shadow-none dark:shadow-[0_0_10px_rgba(245,158,11,0.5)]';
    if (strength < 90) return 'bg-cyan-500 shadow-none dark:shadow-[0_0_10px_rgba(6,182,212,0.5)]';
    return 'bg-green-500 shadow-none dark:shadow-[0_0_10px_rgba(34,197,94,0.5)]';
  };

  const getStrengthLabel = () => {
    if (strength === 0) return '';
    if (strength < 40) return t('weak', language);
    if (strength < 70) return t('moderate', language);
    if (strength < 90) return t('good', language);
    return t('excellent', language);
  };

  return (
    <div className="glass-card p-6 md:p-8 max-w-2xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-cyan-100 dark:bg-cyan-500/10 rounded-xl">
          <Shield className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t('password_checker', language)}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-green-600 dark:text-green-400" />
            {t('privacy_warning', language)}
          </p>
        </div>
      </div>

      <div className="relative mb-6">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t('enter_password', language)}
          className="w-full bg-white/50 dark:bg-black/20 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-4 text-lg text-slate-900 dark:text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all pr-12 rtl:pl-12 rtl:pr-4 placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />
        <button
          onClick={() => setShowPassword(!showPassword)}
          className="absolute top-1/2 -translate-y-1/2 right-4 rtl:left-4 rtl:right-auto text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          title={t('show_hide', language)}
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-slate-700 dark:text-slate-300">{t('password_strength', language)}</span>
          <span className={`font-bold ${
            strength < 40 ? 'text-red-600 dark:text-red-400' : 
            strength < 70 ? 'text-yellow-600 dark:text-yellow-400' : 
            strength < 90 ? 'text-cyan-600 dark:text-cyan-400' : 'text-green-600 dark:text-green-400'
          }`}>{getStrengthLabel()}</span>
        </div>
        <div className="h-2 w-full bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/5 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full transition-all duration-300 ${getStrengthColor()}`}
            initial={{ width: 0 }}
            animate={{ width: `${strength}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {breach.status !== 'idle' && (
        <div className={`mb-6 p-4 rounded-xl border flex items-start gap-3 text-sm ${
          breach.status === 'found'
            ? 'bg-red-50 dark:bg-red-500/10 border-red-300 dark:border-red-500/30 text-red-700 dark:text-red-300'
            : breach.status === 'safe'
            ? 'bg-green-50 dark:bg-green-500/10 border-green-300 dark:border-green-500/30 text-green-700 dark:text-green-300'
            : 'bg-slate-50 dark:bg-black/20 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
        }`}>
          {breach.status === 'found' && <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />}
          {breach.status === 'safe' && <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />}
          {(breach.status === 'checking' || breach.status === 'error') && <Shield className="w-5 h-5 shrink-0 mt-0.5" />}
          <span>
            {breach.status === 'checking' && (language === 'ar' ? 'جارٍ التحقق من قواعد كلمات المرور المسربة…' : 'Checking known breach databases…')}
            {breach.status === 'safe' && (language === 'ar' ? 'لم تُعثر هذه الكلمة في قواعد التسريبات المعروفة. (تم التحقق دون إرسال كلمة المرور نفسها)' : 'Not found in known breach databases. (Checked without sending your password)')}
            {breach.status === 'found' && (language === 'ar' ? `تحذير: ظهرت كلمة المرور هذه في ${breach.count?.toLocaleString()} تسريب معروف. غيّرها فوراً في كل حساب يستخدمها.` : `Warning: this password appears in ${breach.count?.toLocaleString()} known breaches. Change it everywhere you use it.`)}
            {breach.status === 'error' && (language === 'ar' ? 'تعذّر الوصول إلى قواعد التسريبات الآن. حاول مرة أخرى.' : 'Could not reach the breach database. Try again.')}
          </span>
        </div>
      )}

      {feedback.length > 0 && (
        <div className="space-y-3 mt-8 p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-slate-200 dark:border-white/5">
          {feedback.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              {item.type === 'error' && <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />}
              {item.type === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0" />}
              {item.type === 'success' && <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0" />}
              <span className="text-slate-800 dark:text-slate-300">{item.text}</span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
