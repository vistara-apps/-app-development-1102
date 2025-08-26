import React, { useState } from 'react';
import { Clock, Zap, Turtle, AlertCircle } from 'lucide-react';
import { FeeSlider } from './FeeSlider';
import { GasInput } from './GasInput';
import type { FeeData } from '../types';

interface FeeEstimatorProps {
  network: string;
  feeData: FeeData | null;
  loading: boolean;
  error: string | null;
}

export const FeeEstimator: React.FC<FeeEstimatorProps> = ({
  network,
  feeData,
  loading,
  error
}) => {
  const [selectedSpeed, setSelectedSpeed] = useState<'slow' | 'standard' | 'fast'>('standard');
  const [transactionAmount, setTransactionAmount] = useState('');

  if (loading) {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center gap-2 text-red-600 mb-2">
          <AlertCircle className="w-5 h-5" />
          <h3 className="font-semibold">Error Loading Fee Data</h3>
        </div>
        <p className="text-textSecondary">{error}</p>
      </div>
    );
  }

  if (!feeData) return null;

  const speedOptions = [
    {
      key: 'slow' as const,
      label: 'Slow',
      icon: Turtle,
      fee: feeData.slow.fee,
      time: feeData.slow.estimatedTime,
      description: 'Lower cost, longer wait'
    },
    {
      key: 'standard' as const,
      label: 'Standard',
      icon: Clock,
      fee: feeData.standard.fee,
      time: feeData.standard.estimatedTime,
      description: 'Balanced cost and speed'
    },
    {
      key: 'fast' as const,
      label: 'Fast',
      icon: Zap,
      fee: feeData.fast.fee,
      time: feeData.fast.estimatedTime,
      description: 'Higher cost, faster confirmation'
    }
  ];

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <h2 className="display mb-6">Fee Estimation for {network.charAt(0).toUpperCase() + network.slice(1)}</h2>
      
      {/* Transaction Amount Input */}
      <div className="mb-6">
        <GasInput
          value={transactionAmount}
          onChange={setTransactionAmount}
          placeholder="Enter transaction amount (optional)"
        />
      </div>

      {/* Speed Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {speedOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = selectedSpeed === option.key;
          
          return (
            <button
              key={option.key}
              onClick={() => setSelectedSpeed(option.key)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-textSecondary'}`} />
                <span className="font-semibold">{option.label}</span>
              </div>
              <div className="space-y-1">
                <div className="text-lg font-bold text-textPrimary">
                  {option.fee.toFixed(6)} ETH
                </div>
                <div className="text-sm text-textSecondary">
                  ~{option.time} minutes
                </div>
                <div className="text-xs text-textSecondary">
                  {option.description}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fee Slider */}
      <FeeSlider
        value={feeData[selectedSpeed].fee}
        min={feeData.slow.fee}
        max={feeData.fast.fee}
        onChange={(value) => {
          // Find closest speed option based on fee value
          const distances = speedOptions.map(option => 
            Math.abs(option.fee - value)
          );
          const closestIndex = distances.indexOf(Math.min(...distances));
          setSelectedSpeed(speedOptions[closestIndex].key);
        }}
      />

      {/* Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold mb-2">Transaction Summary</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-textSecondary">Network:</span>
            <span className="ml-2 font-medium capitalize">{network}</span>
          </div>
          <div>
            <span className="text-textSecondary">Speed:</span>
            <span className="ml-2 font-medium">{speedOptions.find(o => o.key === selectedSpeed)?.label}</span>
          </div>
          <div>
            <span className="text-textSecondary">Estimated Fee:</span>
            <span className="ml-2 font-medium">{feeData[selectedSpeed].fee.toFixed(6)} ETH</span>
          </div>
          <div>
            <span className="text-textSecondary">Confirmation Time:</span>
            <span className="ml-2 font-medium">~{feeData[selectedSpeed].estimatedTime} min</span>
          </div>
        </div>
      </div>
    </div>
  );
};