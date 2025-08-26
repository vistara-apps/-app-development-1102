import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Header } from './components/Header';
import { FeeEstimator } from './components/FeeEstimator';
import { NetworkStatus } from './components/NetworkStatus';
import { PremiumFeatures } from './components/PremiumFeatures';
import { useFeeData } from './hooks/useFeeData';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [selectedNetwork, setSelectedNetwork] = useState('base');
  const [hasPremium, setHasPremium] = useState(false);
  const { feeData, congestionData, loading, error, refetch } = useFeeData(selectedNetwork);
  const { createSession } = usePaymentContext();

  const handlePremiumUpgrade = async () => {
    try {
      await createSession();
      setHasPremium(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, [refetch]);

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="container max-w-4xl mx-auto space-y-6">
        {/* Network Selection */}
        <div className="bg-surface rounded-lg p-4 shadow-card">
          <h2 className="display mb-4">Select Network</h2>
          <div className="flex gap-2 flex-wrap">
            {['base', 'ethereum', 'polygon', 'arbitrum', 'optimism'].map((network) => (
              <button
                key={network}
                onClick={() => setSelectedNetwork(network)}
                className={`px-4 py-2 rounded-md capitalize transition-colors ${
                  selectedNetwork === network
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-textPrimary hover:bg-gray-200'
                }`}
              >
                {network}
              </button>
            ))}
          </div>
        </div>

        {/* Network Status */}
        <NetworkStatus 
          network={selectedNetwork}
          congestionLevel={congestionData?.congestionLevel || 'medium'}
          loading={loading}
        />

        {/* Fee Estimator */}
        <FeeEstimator 
          network={selectedNetwork}
          feeData={feeData}
          loading={loading}
          error={error}
        />

        {/* Premium Features */}
        {!hasPremium && (
          <PremiumFeatures onUpgrade={handlePremiumUpgrade} />
        )}

        {/* Premium Analytics */}
        {hasPremium && (
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="display mb-4">🎉 Premium Analytics Unlocked</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-accent/10 rounded-md">
                <h4 className="font-semibold text-accent mb-2">Historical Data</h4>
                <p className="text-sm text-textSecondary">View fee trends over the past 7 days</p>
              </div>
              <div className="p-4 bg-primary/10 rounded-md">
                <h4 className="font-semibold text-primary mb-2">Cross-chain Comparison</h4>
                <p className="text-sm text-textSecondary">Compare fees across all networks</p>
              </div>
            </div>
          </div>
        )}

        {/* Wallet Connection */}
        <div className="flex justify-center py-4">
          <ConnectButton />
        </div>
      </main>
    </div>
  );
}

export default App;