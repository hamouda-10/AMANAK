import React, { useState } from 'react';
import { AppProvider } from './store/AppContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Scanner } from './components/Scanner';
import { PasswordChecker } from './components/PasswordChecker';
import { Settings } from './components/Settings';
import { Report } from './components/Report';
import { PhishingSimulator } from './components/PhishingSimulator';
import { BrowserPrivacy } from './components/BrowserPrivacy';
import { Tasks } from './components/Tasks';
import { PasswordGenerator } from './components/PasswordGenerator';
import { EncryptionSimulator } from './components/EncryptionSimulator';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'scanner':
        return <Scanner onComplete={() => setCurrentPage('report')} />;
      case 'password':
        return <PasswordChecker />;
      case 'password_gen':
        return <PasswordGenerator />;
      case 'encryption':
        return <EncryptionSimulator />;
      case 'phishing':
        return <PhishingSimulator />;
      case 'browser':
        return <BrowserPrivacy />;
      case 'tasks':
        return <Tasks />;
      case 'report':
        return <Report />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
