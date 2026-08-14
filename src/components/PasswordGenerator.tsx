import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/AppContext';
import { KeyRound, Copy, RefreshCw, Check } from 'lucide-react';

export function PasswordGenerator() {
  const { language } = useAppStore();
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  });
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let charset = '';
    if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (options.numbers) charset += '0123456789';
    if (options.symbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    
    if (charset === '') {
      setPassword('');
      return;
    }

    let newPassword = '';
    for (let i = 0; i < length; i++) {
      newPassword += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(newPassword);
    setCopied(false);
  };

  useEffect(() => {
    generatePassword();
  }, [length, options]);

  const copyToClipboard = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleOption = (key: keyof typeof options) => {
    const newOptions = { ...options, [key]: !options[key] };
    // Prevent unchecking all
    if (!Object.values(newOptions).some(v => v)) return;
    setOptions(newOptions);
  };

  return (
    <div className="max-w-2xl mx-auto w-full space-y-8">
      <div className="flex items-center gap-3 mb-8">
        <KeyRound className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {language === 'ar' ? 'مولد كلمات المرور' : 'Password Generator'}
        </h2>
      </div>

      <div className="glass-card p-6 md:p-8">
        <div className="relative mb-8">
          <div className="w-full bg-white/50 dark:bg-black/20 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-6 text-2xl font-mono text-center text-slate-900 dark:text-white break-all flex items-center justify-center min-h-[100px]">
            {password}
          </div>
          <div className="absolute top-2 right-2 rtl:left-2 rtl:right-auto flex gap-2">
            <button 
              onClick={generatePassword}
              className="p-2 bg-slate-200 dark:bg-white/10 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 rounded-lg transition-colors"
              title={language === 'ar' ? 'توليد كلمة جديدة' : 'Regenerate'}
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button 
              onClick={copyToClipboard}
              className={`p-2 rounded-lg transition-colors ${copied ? 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400' : 'bg-slate-200 dark:bg-white/10 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400'}`}
              title={language === 'ar' ? 'نسخ' : 'Copy'}
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="font-semibold text-slate-800 dark:text-slate-200">
                {language === 'ar' ? 'طول كلمة المرور' : 'Password Length'}: {length}
              </label>
            </div>
            <input 
              type="range" 
              min="8" 
              max="64" 
              value={length} 
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full accent-cyan-500 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={options.uppercase} 
                onChange={() => toggleOption('uppercase')}
                className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
              />
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {language === 'ar' ? 'حروف كبيرة (A-Z)' : 'Uppercase (A-Z)'}
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={options.lowercase} 
                onChange={() => toggleOption('lowercase')}
                className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
              />
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {language === 'ar' ? 'حروف صغيرة (a-z)' : 'Lowercase (a-z)'}
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={options.numbers} 
                onChange={() => toggleOption('numbers')}
                className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
              />
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {language === 'ar' ? 'أرقام (0-9)' : 'Numbers (0-9)'}
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={options.symbols} 
                onChange={() => toggleOption('symbols')}
                className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
              />
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {language === 'ar' ? 'رموز (!@#$)' : 'Symbols (!@#$)'}
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
