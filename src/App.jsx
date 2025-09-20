import React from 'react';
import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-dark-text-primary">
      <AppShell>
        <Dashboard />
      </AppShell>
    </div>
  );
}

export default App;