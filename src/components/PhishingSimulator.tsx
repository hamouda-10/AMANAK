import React from 'react';
import { useAppStore } from '../store/AppContext';
import { Target, AlertTriangle, CheckCircle, Info } from 'lucide-react';

const examples = [
  {
    id: 1,
    sender: { ar: 'الدعم الفني للبنك', en: 'Bank Support' },
    email: 'support@bank-security-update-now.com',
    subject: { ar: 'إغلاق حسابك البنكي - إجراء مطلوب', en: 'Account Suspension - Action Required' },
    content: {
      ar: 'عزيزي العميل، لاحظنا نشاطاً مشبوهاً على حسابك. يرجى تسجيل الدخول فوراً لتأكيد هويتك وإلا سيتم إغلاق الحساب نهائياً.',
      en: 'Dear Customer, we noticed suspicious activity on your account. Please log in immediately to verify your identity or your account will be permanently closed.'
    },
    button: { ar: 'تأكيد الهوية الآن', en: 'Verify Identity Now' },
    isPhishing: true,
    flags: [
      { ar: 'عنوان البريد الإلكتروني مزيف (bank-security-update-now.com)', en: 'Fake email address domain' },
      { ar: 'خلق شعور زائف بالاستعجال والخوف (إغلاق نهائي)', en: 'Creates a false sense of urgency/fear' },
      { ar: 'يطلب النقر على رابط لتسجيل الدخول مباشرة', en: 'Asks you to click a link to log in directly' }
    ]
  }
];

export function PhishingSimulator() {
  const { language } = useAppStore();
  const [revealed, setRevealed] = React.useState(false);
  
  const ex = examples[0];

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8">
      <div className="flex items-center gap-3 mb-8">
        <Target className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {language === 'ar' ? 'محاكي التصيد الاحتيالي' : 'Phishing Simulator'}
        </h2>
      </div>

      <p className="text-slate-600 dark:text-slate-400 text-lg">
        {language === 'ar' 
          ? 'تعلم كيف تكتشف رسائل البريد الإلكتروني الخبيثة التي تحاول سرقة بياناتك.' 
          : 'Learn how to spot malicious emails attempting to steal your data.'}
      </p>

      <div className="glass-card overflow-hidden border border-slate-200 dark:border-white/10 shadow-lg">
        {/* Email Header */}
        <div className="bg-slate-100 dark:bg-slate-800/50 p-4 border-b border-slate-200 dark:border-white/10">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{ex.sender[language]}</p>
              <p className={`text-sm ${revealed ? 'text-red-500 font-bold bg-red-500/10 inline-block px-1 rounded' : 'text-slate-500 dark:text-slate-400'}`}>
                &lt;{ex.email}&gt;
              </p>
            </div>
            <span className="text-xs text-slate-400">10:42 AM</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mt-2">{ex.subject[language]}</h3>
        </div>

        {/* Email Body */}
        <div className="p-6 bg-white dark:bg-slate-900/50">
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
            {ex.content[language]}
          </p>
          <div className="text-center md:text-start rtl:md:text-right">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow cursor-pointer transition-colors relative">
              {ex.button[language]}
              {revealed && (
                <span className="absolute -inset-1 border-2 border-red-500 rounded-lg animate-pulse" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-center pt-4">
        {!revealed ? (
          <button 
            onClick={() => setRevealed(true)}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all"
          >
            {language === 'ar' ? 'اكتشف الخدع (تحليل الرسالة)' : 'Reveal Red Flags'}
          </button>
        ) : (
          <div className="w-full glass-card p-6 border-red-500/30 bg-red-500/5">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              <h3 className="text-xl font-bold text-red-600 dark:text-red-400">
                {language === 'ar' ? 'علامات الخطر في هذه الرسالة:' : 'Red flags in this email:'}
              </h3>
            </div>
            <ul className="space-y-3">
              {ex.flags.map((flag, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-slate-800 dark:text-slate-200">{flag[language]}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => setRevealed(false)}
              className="mt-6 text-sm text-cyan-600 dark:text-cyan-400 font-semibold hover:underline"
            >
              {language === 'ar' ? 'إعادة المحاولة' : 'Try Again'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
