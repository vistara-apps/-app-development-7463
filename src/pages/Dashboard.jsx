import React, { useState } from 'react';
import MetricCard from '../components/MetricCard';
import InsightCard from '../components/InsightCard';
import ExperimentRunner from '../components/ExperimentRunner';
import DataConnectorSetup from '../components/DataConnectorSetup';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const metrics = [
    {
      name: 'Monthly Recurring Revenue',
      value: '$47,280',
      change: '+12.5%',
      trend: 'up',
      data: [65, 68, 72, 70, 75, 78, 82, 85, 88, 90, 85, 92]
    },
    {
      name: 'Active Users',
      value: '12,847',
      change: '+8.2%',
      trend: 'up',
      data: [120, 125, 130, 128, 135, 140, 145, 142, 148, 152, 155, 158]
    },
    {
      name: 'Conversion Rate',
      value: '3.24%',
      change: '-2.1%',
      trend: 'down',
      data: [3.5, 3.4, 3.6, 3.3, 3.2, 3.1, 3.4, 3.2, 3.1, 3.3, 3.2, 3.24]
    },
    {
      name: 'Churn Rate',
      value: '4.1%',
      change: '+0.8%',
      trend: 'down',
      data: [4.2, 4.0, 4.1, 3.9, 4.0, 4.2, 4.1, 4.3, 4.0, 4.1, 4.2, 4.1]
    }
  ];

  const insights = [
    {
      type: 'anomaly',
      title: 'Conversion Rate Drop Detected',
      description: 'Your conversion rate has dropped 15% in the past 7 days, primarily affecting mobile users.',
      confidence: 0.89,
      impact: 'high',
      recommendations: [
        'Optimize mobile checkout flow',
        'A/B test simplified payment forms',
        'Review mobile page load speeds'
      ]
    },
    {
      type: 'opportunity',
      title: 'Revenue Growth Opportunity',
      description: 'Premium plan upgrades increased 34% after feature announcement. Consider targeted campaigns.',
      confidence: 0.92,
      impact: 'medium',
      recommendations: [
        'Launch premium feature email campaign',
        'Create in-app upgrade prompts',
        'Offer limited-time upgrade incentives'
      ]
    }
  ];

  const experiments = [
    {
      id: 1,
      name: 'Checkout Flow Optimization',
      status: 'active',
      progress: 67,
      variants: ['Control', 'Single Page', 'Progressive'],
      metric: 'Conversion Rate',
      improvement: '+12.3%',
      confidence: 0.85
    },
    {
      id: 2,
      name: 'Onboarding Email Series',
      status: 'completed',
      progress: 100,
      variants: ['Control', 'Educational', 'Social Proof'],
      metric: 'Activation Rate',
      improvement: '+8.7%',
      confidence: 0.94
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'insights', name: 'AI Insights' },
    { id: 'experiments', name: 'Experiments' },
    { id: 'connectors', name: 'Data Sources' }
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-dark-border">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                py-2 px-1 border-b-2 font-medium text-sm transition-colors
                ${activeTab === tab.id
                  ? 'border-accent text-accent'
                  : 'border-transparent text-dark-text-secondary hover:text-dark-text-primary hover:border-dark-border'
                }
              `}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {metrics.map((metric, index) => (
                <MetricCard key={index} metric={metric} />
              ))}
            </div>

            {/* Quick Insights */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-dark-text-primary">Latest AI Insights</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {insights.slice(0, 2).map((insight, index) => (
                  <InsightCard key={index} insight={insight} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-semibold text-dark-text-primary">AI-Powered Insights</h2>
              <button className="mt-4 sm:mt-0 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
                Generate New Insights
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {insights.map((insight, index) => (
                <InsightCard key={index} insight={insight} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'experiments' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-semibold text-dark-text-primary">Experiment Manager</h2>
              <button className="mt-4 sm:mt-0 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                Create Experiment
              </button>
            </div>
            <div className="space-y-4">
              {experiments.map((experiment) => (
                <ExperimentRunner key={experiment.id} experiment={experiment} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'connectors' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-dark-text-primary">Data Connectors</h2>
            <DataConnectorSetup />
          </div>
        )}
      </div>
    </div>
  );
}