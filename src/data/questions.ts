import { Question } from '../types';

export const categories = [
  { id: 'password_sec', icon: 'Key' },
  { id: 'tfa_sec', icon: 'ShieldCheck' },
  { id: 'email_sec', icon: 'Mail' },
  { id: 'device_sec', icon: 'Smartphone' },
  { id: 'browser_sec', icon: 'Globe' },
  { id: 'network_sec', icon: 'Wifi' },
  { id: 'privacy_sec', icon: 'EyeOff' },
  { id: 'backup_sec', icon: 'Database' },
  { id: 'phishing_sec', icon: 'AlertTriangle' }
];

export const questions: Question[] = [
  // Password Security
  {
    id: 'q_pwd_1',
    categoryId: 'password_sec',
    type: 'boolean',
    question: { ar: 'هل تستخدم كلمة مرور مختلفة لكل حساب من حساباتك المهمة؟', en: 'Do you use a different password for each of your important accounts?' },
    points: 10
  },
  {
    id: 'q_pwd_2',
    categoryId: 'password_sec',
    type: 'boolean',
    question: { ar: 'هل تستخدم مدير كلمات مرور (Password Manager) موثوق؟', en: 'Do you use a reputable Password Manager?' },
    points: 10
  },
  
  // 2FA
  {
    id: 'q_tfa_1',
    categoryId: 'tfa_sec',
    type: 'boolean',
    question: { ar: 'هل تستخدم المصادقة الثنائية (2FA) لحساباتك الأساسية؟', en: 'Do you use Two-Factor Authentication (2FA) for your primary accounts?' },
    points: 15
  },
  {
    id: 'q_tfa_2',
    categoryId: 'tfa_sec',
    type: 'choice',
    question: { ar: 'كيف تتلقى رموز المصادقة الثنائية عادة؟', en: 'How do you usually receive 2FA codes?' },
    options: [
      { id: 'opt_1', label: { ar: 'تطبيق مصادقة (مثل Google Authenticator)', en: 'Authenticator App' }, points: 10 },
      { id: 'opt_2', label: { ar: 'رسالة نصية SMS', en: 'SMS text message' }, points: 5 },
      { id: 'opt_3', label: { ar: 'لا أستخدم المصادقة الثنائية', en: "I don't use 2FA" }, points: 0 }
    ]
  },

  // Email
  {
    id: 'q_eml_1',
    categoryId: 'email_sec',
    type: 'boolean',
    question: { ar: 'هل تراجع نشاط تسجيل الدخول لحساب بريدك الإلكتروني؟', en: 'Do you review the login activity for your email account?' },
    points: 10
  },

  // Device
  {
    id: 'q_dev_1',
    categoryId: 'device_sec',
    type: 'boolean',
    question: { ar: 'هل جهازك محمي برمز مرور أو بصمة/وجه؟', en: 'Is your device protected by a passcode or biometric (fingerprint/face)?' },
    points: 10
  },
  {
    id: 'q_dev_2',
    categoryId: 'device_sec',
    type: 'boolean',
    question: { ar: 'هل تفعل التحديثات التلقائية لنظام التشغيل؟', en: 'Do you enable automatic operating system updates?' },
    points: 10
  },

  // Network
  {
    id: 'q_net_1',
    categoryId: 'network_sec',
    type: 'boolean',
    question: { ar: 'هل تتجنب إدخال بيانات حساسة عند استخدام شبكات Wi-Fi عامة؟', en: 'Do you avoid entering sensitive data when using public Wi-Fi networks?' },
    points: 10
  },

  // Backup
  {
    id: 'q_bck_1',
    categoryId: 'backup_sec',
    type: 'boolean',
    question: { ar: 'هل تحتفظ بنسخ احتياطية دورية لملفاتك المهمة؟', en: 'Do you keep regular backups of your important files?' },
    points: 10
  },

  // Privacy
  {
    id: 'q_prv_1',
    categoryId: 'privacy_sec',
    type: 'boolean',
    question: { ar: 'هل تراجع الأذونات (الكاميرا، الموقع) الممنوحة للتطبيقات؟', en: 'Do you review permissions (camera, location) granted to apps?' },
    points: 10
  },

  // Phishing (Interactive Scenario)
  {
    id: 'q_phish_1',
    categoryId: 'phishing_sec',
    type: 'phishing',
    question: { 
      ar: 'وصلتك رسالة: "عزيزي العميل، تم إيقاف حسابك البنكي. اضغط هنا لتأكيد هويتك: http://login-bank-security.com". هل هذه الرسالة:', 
      en: 'You received a message: "Dear customer, your bank account is suspended. Click here to verify your identity: http://login-bank-security.com". Is this message:' 
    },
    options: [
      { id: 'safe', label: { ar: 'آمنة', en: 'Safe' }, points: 0 },
      { id: 'suspicious', label: { ar: 'مشبوهة', en: 'Suspicious' }, points: 15 }
    ]
  }
];
