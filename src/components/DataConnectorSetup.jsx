import React, { useState } from 'react';
import { Check, AlertCircle, Loader, Plus } from 'lucide-react';

const connectors = [
  {
    name: 'Google Analytics',
    description: 'Website traffic and user behavior data',
    status: 'connected',
    lastSync: '2 minutes ago',
    icon: '📊'
  },
  {
    name: 'Stripe',
    description: 'Payment and subscription data',
    status: 'connected',
    lastSync: '5 minutes ago',
    icon: '💳'
  },
  {
    name: 'Salesforce',
    description: 'CRM and sales pipeline data',
    status: 'error',
    lastSync: '2 hours ago',
    icon: '🏢'
  },
  {
    name: 'Mixpanel',
    description: 'Product analytics and events',
    status: 'pending',
    lastSync: 'Never',
    icon: '📈'
  },
  {
    name: 'HubSpot',
    description: 'Marketing and customer data',
    status: 'disconnected',
    lastSync: 'Never',
    icon: '🎯'
  }
];

export default function DataConnectorSetup() {
  const [connecting, setConnecting] = useState(null);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <Check className="w-4 h-4 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'pending':
        return <Loader className="w-4 h-4 text-orange-400 animate-spin" />;
      default:
        return <Plus className="w-4 h-4 text-dark-text-secondary" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-green-400 bg-green-400/10';
      case 'error':
        return 'text-red-400 bg-red-400/10';
      case 'pending':
        return 'text-orange-400 bg-orange-400/10';
      default:
        return 'text-dark-text-secondary bg-dark-bg';
    }
  };

  const handleConnect = async (connectorName) => {
    setConnecting(connectorName);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setConnecting(null);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {connectors.map((connector, index) => (
          <div 
            key={index}
            className="bg-dark-surface rounded-lg border border-dark-border shadow-card p-6 hover:shadow-modal transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{connector.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-dark-text-primary">
                    {connector.name}
                  </h3>
                  <p className="text-sm text-dark-text-secondary">
                    {connector.description}
                  </p>
                </div>
              </div>
              {getStatusIcon(connector.status)}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-dark-text-secondary">Status</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(connector.status)}`}>
                  {connector.status}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-dark-text-secondary">Last Sync</span>
                <span className="text-xs text-dark-text-primary">{connector.lastSync}</span>
              </div>

              <div className="pt-2">
                {connector.status === 'connected' ? (
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 border border-dark-border text-dark-text-secondary rounded-lg text-sm font-medium hover:text-dark-text-primary transition-colors">
                      Configure
                    </button>
                    <button className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                      Disconnect
                    </button>
                  </div>
                ) : connector.status === 'error' ? (
                  <button 
                    onClick={() => handleConnect(connector.name)}
                    disabled={connecting === connector.name}
                    className="w-full px-3 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors disabled:opacity-50"
                  >
                    {connecting === connector.name ? 'Reconnecting...' : 'Reconnect'}
                  </button>
                ) : (
                  <button 
                    onClick={() => handleConnect(connector.name)}
                    disabled={connecting === connector.name}
                    className="w-full px-3 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors disabled:opacity-50"
                  >
                    {connecting === connector.name ? 'Connecting...' : 'Connect'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-dark-surface rounded-lg border border-dark-border shadow-card p-6">
        <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
          Need a Different Integration?
        </h3>
        <p className="text-dark-text-secondary mb-4">
          Don't see your data source? We support custom integrations via API, webhooks, or CSV uploads.
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
            Request Integration
          </button>
          <button className="px-4 py-2 border border-dark-border text-dark-text-secondary rounded-lg text-sm font-medium hover:text-dark-text-primary transition-colors">
            Upload CSV
          </button>
          <button className="px-4 py-2 border border-dark-border text-dark-text-secondary rounded-lg text-sm font-medium hover:text-dark-text-primary transition-colors">
            API Documentation
          </button>
        </div>
      </div>
    </div>
  );
}