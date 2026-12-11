import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, Language, Theme, AssessmentResult } from '../types';

interface AppContextType extends AppState {
  setLanguage: (lang: Language) => void;
  setTheme: (theme: Theme) => void;
  addResult: (result: AssessmentResult) => void;
  toggleChecklist: (id: string) => void;
  resetData: () => void;
  loadDemo: () => void;
}

const defaultState: AppState = {
  language: 'ar',
  theme: 'dark', // Brand surface: warm dark + gold
  history: [],
  checklist: {}
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('securecheck_state');
    return saved ? JSON.parse(saved) : defaultState;
  });

  useEffect(() => {
    localStorage.setItem('securecheck_state', JSON.stringify(state));
    
    // Apply language
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';

    // Apply theme (dark is the brand default)
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add('dark'); // dark is the only brand surface
  }, [state]);

  const setLanguage = (language: Language) => setState(s => ({ ...s, language }));
  const setTheme = (theme: Theme) => setState(s => ({ ...s, theme }));
  
  const addResult = (result: AssessmentResult) => {
    setState(s => ({ ...s, history: [result, ...s.history] }));
  };

  const toggleChecklist = (id: string) => {
    setState(s => ({
      ...s,
      checklist: { ...s.checklist, [id]: !s.checklist[id] }
    }));
  };

  const resetData = () => {
    setState({ ...defaultState, language: state.language, theme: state.theme });
  };

  const loadDemo = () => {
    const demoResult: AssessmentResult = {
      id: 'demo-1',
      date: Date.now() - 86400000,
      overallScore: 68,
      categories: {
        password_sec: 80,
        tfa_sec: 20,
        email_sec: 70,
        device_sec: 90,
        browser_sec: 60,
        network_sec: 50,
        privacy_sec: 80,
        backup_sec: 30,
        phishing_sec: 100
      }
    };
    setState(s => ({ ...s, history: [demoResult] }));
  };

  return (
    <AppContext.Provider value={{ ...state, setLanguage, setTheme, addResult, toggleChecklist, resetData, loadDemo }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore must be used within AppProvider');
  return context;
}
