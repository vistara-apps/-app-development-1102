import React from 'react';
import { Activity, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface NetworkStatusProps {
  network: string;
  congestionLevel: 'low' | 'medium' | 'high';
  loading: boolean;
}

const NetworkStatusCard: React.FC<{
  level: 'low' | 'medium' | 'high';
  network: string;
}> = ({ level, network }) => {
  const configs = {
    low: {
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      title: 'Low Congestion',
      description: 'Network is running smoothly with low transaction volume'
    },
    medium: {
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      title: 'Moderate Congestion',
      description: 'Network experiencing normal traffic levels'
    },
    high: {
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      title: 'High Congestion',
      description: 'Network is busy - expect higher fees and longer confirmation times'
    }
  };

  const config = configs[level];
  const Icon = config.icon;

  return (
    <div className={`p-4 rounded-lg border-2 ${config.bgColor} ${config.borderColor}`}>
      <div className="flex items-center gap-3 mb-2">
        <Icon className={`w-5 h-5 ${config.color}`} />
        <h3 className={`font-semibold ${config.color}`}>{config.title}</h3>
      </div>
      <p className="text-sm text-textSecondary">{config.description}</p>
      <div className="mt-2 text-xs text-textSecondary">
        Network: <span className="font-medium capitalize">{network}</span>
      </div>
    </div>
  );
};

export const NetworkStatus: React.FC<NetworkStatusProps> = ({
  network,
  congestionLevel,
  loading
}) => {
  if (loading) {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-16 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-primary" />
        <h2 className="display">Network Status</h2>
      </div>
      
      <NetworkStatusCard level={congestionLevel} network={network} />
      
      <div className="mt-4 p-3 bg-gray-50 rounded-md">
        <h4 className="text-sm font-semibold mb-1">Why does this matter?</h4>
        <p className="text-xs text-textSecondary">
          Network congestion directly affects transaction fees and confirmation times. 
          During high congestion, you may want to wait or pay higher fees for faster confirmation.
        </p>
      </div>
    </div>
  );
};