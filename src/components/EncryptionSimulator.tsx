import React, { useState } from 'react';
import { useAppStore } from '../store/AppContext';
import { Lock, Unlock, ArrowRight, ArrowLeft } from 'lucide-react';

export function EncryptionSimulator() {
  const { language } = useAppStore();
  const [text, setText] = useState('');
  const [key, setKey] = useState('');
  const [result, setResult] = useState('');

  // Simple XOR Cipher for educational purposes
  const processXOR = (input: string, secret: string) => {
    if (!input || !secret) return input;
    let output = '';
    for (let i = 0; i < input.length; i++) {
      output += String.fromCharCode(input.charCodeAt(i) ^ secret.charCodeAt(i % secret.length));
    }
    return output;
  };

  const handleEncrypt = () => {
    if (!text || !key) return;
    try {
      const encrypted = processXOR(text, key);
      // Encode to base64 to make it readable
      setResult(btoa(encrypted));
    } catch (e) {
      setResult('Error encoding text');
    }
  };

  const handleDecrypt = () => {
    if (!text || !key) return;
    try {
      // Decode from base64 first
      const decoded = atob(text);
      const decrypted = processXOR(decoded, key);
      setResult(decrypted);
    } catch (e) {
      setResult(language === 'ar' ? 'نص غير صالح لفك التشفير' : 'Invalid text for decryption');
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8">
      <div className="flex items-center gap-3 mb-8">
        <Lock className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {language === 'ar' ? 'محاكي التشفير (Encryption)' : 'Encryption Simulator'}
        </h2>
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-200 dark:border-indigo-500/20 p-6 rounded-xl mb-8">
        <h3 className="font-bold text-indigo-900 dark:text-indigo-100 mb-2">
          {language === 'ar' ? 'كيف يعمل التشفير المتماثل؟' : 'How does Symmetric Encryption work?'}
        </h3>
        <p className="text-indigo-800 dark:text-indigo-300 text-sm leading-relaxed">
          {language === 'ar' 
            ? 'في التشفير المتماثل (Symmetric Encryption)، يتم استخدام نفس المفتاح السري (Secret Key) لتشفير النص الأصلي ليصبح غير مقروء، واستخدامه مرة أخرى لفك تشفير النص وإعادته لأصله. جرب بنفسك!'
            : 'In Symmetric Encryption, the same secret key is used to lock (encrypt) the plain text into unreadable cipher text, and used again to unlock (decrypt) it back. Try it yourself!'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="block font-bold text-slate-800 dark:text-slate-200">
            {language === 'ar' ? 'النص (Text)' : 'Text Input'}
          </label>
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-32 bg-white/50 dark:bg-black/20 border border-slate-300 dark:border-white/10 rounded-xl p-4 text-slate-900 dark:text-white focus:border-cyan-500 outline-none resize-none"
            placeholder={language === 'ar' ? 'أدخل النص هنا...' : 'Enter text here...'}
          />
        </div>
        
        <div className="space-y-4">
          <label className="block font-bold text-slate-800 dark:text-slate-200">
            {language === 'ar' ? 'النتيجة (Result)' : 'Result Output'}
          </label>
          <textarea 
            value={result}
            readOnly
            className="w-full h-32 bg-slate-100 dark:bg-black/40 border border-slate-300 dark:border-white/10 rounded-xl p-4 text-cyan-700 dark:text-cyan-400 font-mono outline-none resize-none"
            placeholder={language === 'ar' ? 'ستظهر النتيجة هنا...' : 'Result will appear here...'}
          />
        </div>
      </div>

      <div className="glass-card p-6 mt-8 flex flex-col md:flex-row items-center gap-6 justify-center">
        <div className="w-full md:w-1/2">
          <label className="block font-bold text-slate-800 dark:text-slate-200 mb-2">
            {language === 'ar' ? 'المفتاح السري (Secret Key)' : 'Secret Key'}
          </label>
          <input 
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full bg-white/50 dark:bg-black/20 border border-slate-300 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:border-cyan-500 outline-none"
            placeholder={language === 'ar' ? 'كلمة سر التشفير...' : 'Encryption password...'}
          />
        </div>

        <div className="flex gap-4 w-full md:w-auto">
          <button 
            onClick={handleEncrypt}
            disabled={!text || !key}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg dark:shadow-[0_0_15px_rgba(79,70,229,0.3)]"
          >
            <Lock className="w-5 h-5" />
            {language === 'ar' ? 'تشفير' : 'Encrypt'}
          </button>
          <button 
            onClick={handleDecrypt}
            disabled={!text || !key}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 border border-indigo-600 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 font-bold px-6 py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Unlock className="w-5 h-5" />
            {language === 'ar' ? 'فك التشفير' : 'Decrypt'}
          </button>
        </div>
      </div>
    </div>
  );
}
