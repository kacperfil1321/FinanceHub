import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Converter from './components/Converter';
import History from './components/History';
import News from './components/News';
import './index.css';

const App: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'converter' | 'history' | 'news'>('dashboard');

  return (
    <div className="App">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>FinanceHub</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Kursy walut i surowców na żywo</p>
      </header>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
        <button
          style={{
            background: view === 'dashboard' ? 'var(--accent-color)' : '',
            color: view === 'dashboard' ? '#0f172a' : ''
          }}
          onClick={() => setView('dashboard')}
        >
          Tablica
        </button>
        <button
          style={{
            background: view === 'converter' ? 'var(--accent-color)' : '',
            color: view === 'converter' ? '#0f172a' : ''
          }}
          onClick={() => setView('converter')}
        >
          Przelicznik
        </button>
        <button
          style={{
            background: view === 'history' ? 'var(--accent-color)' : '',
            color: view === 'history' ? '#0f172a' : ''
          }}
          onClick={() => setView('history')}
        >
          Historia
        </button>
        <button
          style={{
            background: view === 'news' ? 'var(--accent-color)' : '',
            color: view === 'news' ? '#0f172a' : ''
          }}
          onClick={() => setView('news')}
        >
          Newsy
        </button>
      </div>

      <main>
        {view === 'dashboard' && <Dashboard />}
        {view === 'converter' && <Converter />}
        {view === 'history' && <History />}
        {view === 'news' && <News />}
      </main>
    </div>
  );
};

export default App;
