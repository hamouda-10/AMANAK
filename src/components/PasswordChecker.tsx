import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Shield, ShieldAlert, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { useAppStore } from '../store/AppContext';
import { t } from '../i18n/translations';
import { motion } from 'framer-motion';

type BreachState =
  | { status: 'idle' }
  | { status: 'checking' }
  | { status: 'notfound' }
  | { status: 'found'; count: number }
  | { status: 'error' };

export function PasswordChecker() {
  const { language } = useAppStore();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState(0);
  const [feedback, setFeedback] = useState<{type: 'success'|'warning'|'error', text: string}[]>([]);
  const [breach, setBreach] = useState<BreachState>({ status: 'idle' });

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

  // The breach lookup runs only when the user presses the button, on the
  // password that was in the field at that moment. Nothing is sent while typing.
  const checkBreach = async () => {
    const candidate = password;
    if (!candidate) return;
    setBreach({ status: 'checking' });
    try {
      const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(candidate));
      const hash = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
      const prefix = hash.slice(0, 5);
      const suffix = hash.slice(5);
      // Add-Padding makes the response a constant size, so the reply itself
      // does not reveal how many real matches a prefix has.
      const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
        headers: { 'Add-Padding': 'true' },
      });
      if (!res.ok) throw new Error('hibp ' + res.status);
      const text = await res.text();
      let count = 0;
      for (const line of text.split('\n')) {
        const [s, c] = line.trim().split(':');
        if (s === suffix) {
          count = parseInt(c, 10) || 0;
          break;
        }
      }
      // Padded rows carry a count of 0, so they land on notfound, not found.
      setBreach(count > 0 ? { status: 'found', count } : { status: 'notfound' });
    } catch {
      setBreach({ status: 'error' });
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    // A result belongs to the password it was produced from, so any edit clears it.
    if (breach.status !== 'idle') setBreach({ status: 'idle' });
  };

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

  const breachBoxClass =
    breach.status === 'found'
      ? 'bg-red-50 dark:bg-red-500/10 border-red-300 dark:border-red-500/30 text-red-700 dark:text-red-300'
      : 'bg-slate-50 dark:bg-black/20 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300';

  return (
    <div className="glass-card p-6 md:p-8 max-w-2xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-cyan-100 dark:bg-cyan-500/10 rounded-xl">
          <Shield className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t('password_checker', language)}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400" />
            <span>{t('privacy_warning', language)}</span>
          </p>
        </div>
      </div>

      <div className="relative mb-4">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => handlePasswordChange(e.target.value)}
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

      <button
        type="button"
        onClick={checkBreach}
        disabled={!password || breach.status === 'checking'}
        className="w-full mb-6 py-3 rounded-xl font-bold text-white bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {breach.status === 'checking'
          ? (language === 'ar' ? 'جارٍ الفحص…' : 'Checking…')
          : t('check_password', language)}
      </button>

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
        <div className={`mb-6 p-4 rounded-xl border flex items-start gap-3 text-sm ${breachBoxClass}`}>
          {breach.status === 'found' && <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />}
          {(breach.status === 'checking' || breach.status === 'error') && <Shield className="w-5 h-5 shrink-0 mt-0.5" />}
          {breach.status === 'notfound' && <Info className="w-5 h-5 shrink-0 mt-0.5" />}
          <span>
            {breach.status === 'checking' && (language === 'ar' ? 'جارٍ الفحص…' : 'Checking…')}
            {breach.status === 'notfound' && (language === 'ar'
              ? 'لم تُعثر هذه الكلمة في قاعدة Have I Been Pwned. هذا لا يعني أنها آمنة — القاعدة تغطي التسريبات المعروفة فقط، وكلمة مرور جديدة قد تكون غير مسربة بعد ومع ذلك ضعيفة أو مكررة.'
              : 'Not found in the Have I Been Pwned dataset. That does not mean it is safe — the dataset only covers known breaches, and a password can be absent from it and still be weak or reused.')}
            {breach.status === 'found' && (language === 'ar'
              ? `تحذير: ظهرت كلمة المرور هذه في ${breach.count.toLocaleString()} تسريب معروف. غيّرها فوراً في كل حساب يستخدمها.`
              : `Warning: this password appears in ${breach.count.toLocaleString()} known breaches. Change it everywhere you use it.`)}
            {breach.status === 'error' && (language === 'ar' ? 'تعذّر الوصول إلى قاعدة التسريبات الآن. حاول مرة أخرى.' : 'Could not reach the breach database. Try again.')}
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
