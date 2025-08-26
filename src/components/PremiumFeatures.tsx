import React from 'react';
import { Crown, TrendingUp, BarChart3, Zap } from 'lucide-react';
import { PrimaryButton } from './PrimaryButton';

interface PremiumFeaturesProps {
  onUpgrade: () => void;
}

export const PremiumFeatures: React.FC<PremiumFeaturesProps> = ({ onUpgrade }) => {
  const features = [
    {
      icon: TrendingUp,
      title: 'Historical Data',
      description: 'View fee trends over the past 7 days to make better timing decisions'
    },
    {
      icon: BarChart3,
      title: 'Cross-chain Comparison',
      description: 'Compare fees across all supported networks in real-time'
    },
    {
      icon: Zap,
      title: 'Priority Notifications',
      description: 'Get alerts when fees drop below your target threshold'
    }
  ];

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card border-2 border-yellow-200">
      <div className="flex items-center gap-2 mb-4">
        <Crown className="w-6 h-6 text-yellow-600" />
        <h2 className="display text-yellow-800">Unlock Premium Features</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="p-4 bg-yellow-50 rounded-lg">
              <Icon className="w-5 h-5 text-yellow-600 mb-2" />
              <h3 className="font-semibold text-yellow-800 mb-1">{feature.title}</h3>
              <p className="text-sm text-yellow-700">{feature.description}</p>
            </div>
          );
        })}
      </div>
      
      <div className="flex items-center justify-between p-4 bg-yellow-100 rounded-lg">
        <div>
          <p className="font-semibold text-yellow-800">Get Advanced Analytics</p>
          <p className="text-sm text-yellow-700">Pay only $2 for premium features</p>
        </div>
        <PrimaryButton onClick={onUpgrade} variant="default">
          Upgrade Now
        </PrimaryButton>
      </div>
    </div>
  );
};