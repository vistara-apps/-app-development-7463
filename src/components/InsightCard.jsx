import React, { useState } from 'react';
import { Brain, AlertTriangle, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';

export default function InsightCard({ insight }) {
  const [expanded, setExpanded] = useState(false);
  
  const getIcon = () => {
    switch (insight.type) {
      case 'anomaly':
        return <AlertTriangle className="w-5 h-5 text-orange-400" />;
      case 'opportunity':
        return <TrendingUp className="w-5 h-5 text-green-400" />;
      default:
        return <Brain className="w-5 h-5 text-accent" />;
    }
  };

  const getImpactColor = () => {
    switch (insight.impact) {
      case 'high':
        return 'text-red-400 bg-red-400/10';
      case 'medium':
        return 'text-orange-400 bg-orange-400/10';
      case 'low':
        return 'text-green-400 bg-green-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="bg-dark-surface rounded-lg border border-dark-border shadow-card hover:shadow-modal transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            {getIcon()}
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor()}`}>
              {insight.impact} impact
            </span>
          </div>
          <div className="text-right">
            <p className="text-xs text-dark-text-secondary">Confidence</p>
            <p className="text-sm font-bold text-dark-text-primary">
              {Math.round(insight.confidence * 100)}%
            </p>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-dark-text-primary mb-2">
          {insight.title}
        </h3>
        
        <p className="text-dark-text-secondary mb-4">
          {insight.description}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center space-x-2 text-accent hover:text-teal-400 transition-colors"
        >
          <span className="text-sm font-medium">
            {expanded ? 'Hide' : 'View'} Recommendations
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-dark-border animate-slide-up">
            <h4 className="text-sm font-medium text-dark-text-primary mb-3">
              AI Recommendations:
            </h4>
            <ul className="space-y-2">
              {insight.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-dark-text-secondary">{rec}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col sm:flex-row gap-2">
              <button className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
                Apply Recommendations
              </button>
              <button className="px-4 py-2 border border-dark-border text-dark-text-secondary rounded-lg text-sm font-medium hover:text-dark-text-primary transition-colors">
                Create Experiment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}