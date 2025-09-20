import React from 'react';
import { Play, Pause, CheckCircle, XCircle } from 'lucide-react';

export default function ExperimentRunner({ experiment }) {
  const getStatusIcon = () => {
    switch (experiment.status) {
      case 'active':
        return <Play className="w-4 h-4 text-green-400" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'paused':
        return <Pause className="w-4 h-4 text-orange-400" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Play className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (experiment.status) {
      case 'active':
        return 'text-green-400 bg-green-400/10';
      case 'completed':
        return 'text-green-400 bg-green-400/10';
      case 'paused':
        return 'text-orange-400 bg-orange-400/10';
      case 'failed':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="bg-dark-surface rounded-lg border border-dark-border shadow-card p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
        <div className="flex items-center space-x-3 mb-4 lg:mb-0">
          {getStatusIcon()}
          <div>
            <h3 className="text-lg font-semibold text-dark-text-primary">
              {experiment.name}
            </h3>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor()}`}>
              {experiment.status}
            </span>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          {experiment.status === 'active' && (
            <>
              <button className="px-4 py-2 border border-dark-border text-dark-text-secondary rounded-lg text-sm font-medium hover:text-dark-text-primary transition-colors">
                Pause
              </button>
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                Stop
              </button>
            </>
          )}
          {experiment.status === 'completed' && (
            <button className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
              View Results
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div>
          <p className="text-xs text-dark-text-secondary">Progress</p>
          <div className="mt-1">
            <div className="w-full bg-dark-bg rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${experiment.progress}%` }}
              />
            </div>
            <p className="text-sm font-medium text-dark-text-primary mt-1">
              {experiment.progress}%
            </p>
          </div>
        </div>
        
        <div>
          <p className="text-xs text-dark-text-secondary">Primary Metric</p>
          <p className="text-sm font-medium text-dark-text-primary">{experiment.metric}</p>
        </div>
        
        <div>
          <p className="text-xs text-dark-text-secondary">Best Performing</p>
          <p className="text-sm font-medium text-green-400">{experiment.improvement}</p>
        </div>
        
        <div>
          <p className="text-xs text-dark-text-secondary">Confidence</p>
          <p className="text-sm font-medium text-dark-text-primary">
            {Math.round(experiment.confidence * 100)}%
          </p>
        </div>
      </div>

      <div>
        <p className="text-xs text-dark-text-secondary mb-2">Variants</p>
        <div className="flex flex-wrap gap-2">
          {experiment.variants.map((variant, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-dark-bg text-dark-text-primary rounded-full text-sm"
            >
              {variant}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}