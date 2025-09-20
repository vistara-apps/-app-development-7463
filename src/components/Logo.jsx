import React from 'react';
import { Brain } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
        <Brain className="w-5 h-5 text-white" />
      </div>
      <div>
        <h1 className="text-lg font-bold text-dark-text-primary">GrowthNavigator</h1>
        <p className="text-xs text-dark-text-secondary">AI</p>
      </div>
    </div>
  );
}