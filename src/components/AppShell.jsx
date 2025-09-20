import React, { useState } from 'react';
import { 
  BarChart3, 
  Brain, 
  FlaskConical, 
  BookOpen, 
  Settings, 
  Menu,
  X,
  Home,
  Database
} from 'lucide-react';
import Logo from './Logo';

const navigation = [
  { name: 'Dashboard', icon: Home, current: true },
  { name: 'AI Insights', icon: Brain, current: false },
  { name: 'Experiments', icon: FlaskConical, current: false },
  { name: 'Playbooks', icon: BookOpen, current: false },
  { name: 'Data Sources', icon: Database, current: false },
  { name: 'Analytics', icon: BarChart3, current: false },
  { name: 'Settings', icon: Settings, current: false },
];

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-dark-surface border-r border-dark-border transform
        lg:relative lg:translate-x-0 lg:w-64
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        transition-transform duration-300 ease-in-out
      `}>
        <div className="flex flex-col h-full">
          {/* Logo and close button */}
          <div className="flex items-center justify-between p-6">
            <Logo />
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 text-dark-text-secondary hover:text-dark-text-primary"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href="#"
                className={`
                  flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors
                  ${item.current 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-dark-bg'
                  }
                `}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </a>
            ))}
          </nav>

          {/* User profile */}
          <div className="p-4 border-t border-dark-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-xs font-semibold text-white">JD</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-dark-text-primary">John Doe</p>
                <p className="text-xs text-dark-text-secondary">Growth Team</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-dark-surface border-b border-dark-border px-4 py-4 lg:px-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-dark-text-secondary hover:text-dark-text-primary"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="hidden lg:block">
              <h1 className="text-2xl font-bold text-dark-text-primary">Dashboard</h1>
            </div>

            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                Connect Data Source
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}