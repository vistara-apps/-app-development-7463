import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function MetricCard({ metric }) {
  const isPositive = metric.trend === 'up';
  const changeColor = metric.name === 'Churn Rate' 
    ? (isPositive ? 'text-red-400' : 'text-green-400')
    : (isPositive ? 'text-green-400' : 'text-red-400');

  return (
    <div className="bg-dark-surface rounded-lg p-6 border border-dark-border shadow-card hover:shadow-modal transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-dark-text-secondary">{metric.name}</h3>
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-green-400" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-400" />
        )}
      </div>
      
      <div className="space-y-2">
        <p className="text-2xl font-bold text-dark-text-primary">{metric.value}</p>
        <p className={`text-sm font-medium ${changeColor}`}>
          {metric.change} from last month
        </p>
      </div>

      {/* Mini chart */}
      <div className="mt-4 h-8 flex items-end space-x-1">
        {metric.data.map((value, index) => (
          <div
            key={index}
            className="flex-1 bg-accent opacity-60 rounded-sm"
            style={{ height: `${(value / Math.max(...metric.data)) * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
}