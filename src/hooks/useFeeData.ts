import { useState, useEffect, useCallback } from 'react';
import type { FeeData, CongestionData } from '../types';

// Mock data generator for demonstration
const generateMockFeeData = (network: string): FeeData => {
  const baseMultiplier = {
    base: 1,
    ethereum: 15,
    polygon: 0.1,
    arbitrum: 0.5,
    optimism: 0.3
  }[network] || 1;

  const congestionMultiplier = 1 + Math.random() * 0.5; // Random congestion factor

  return {
    network,
    timestamp: Date.now(),
    slow: {
      fee: 0.001 * baseMultiplier * congestionMultiplier,
      estimatedTime: 10 + Math.floor(Math.random() * 5)
    },
    standard: {
      fee: 0.002 * baseMultiplier * congestionMultiplier,
      estimatedTime: 3 + Math.floor(Math.random() * 3)
    },
    fast: {
      fee: 0.005 * baseMultiplier * congestionMultiplier,
      estimatedTime: 1 + Math.floor(Math.random() * 2)
    }
  };
};

const generateMockCongestionData = (network: string): CongestionData => {
  const levels = ['low', 'medium', 'high'] as const;
  const randomLevel = levels[Math.floor(Math.random() * levels.length)];
  
  return {
    network,
    congestionLevel: randomLevel,
    txPoolSize: Math.floor(Math.random() * 10000) + 1000,
    avgBlockTime: 12 + Math.random() * 3
  };
};

export const useFeeData = (network: string) => {
  const [feeData, setFeeData] = useState<FeeData | null>(null);
  const [congestionData, setCongestionData] = useState<CongestionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeeData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // In a real implementation, you would make actual API calls here:
      // For Base network: POST to https://mainnet.base.org with eth_gasPrice
      // For other networks: GET to Tatum API or respective RPC endpoints
      
      const mockFeeData = generateMockFeeData(network);
      const mockCongestionData = generateMockCongestionData(network);

      setFeeData(mockFeeData);
      setCongestionData(mockCongestionData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch fee data');
    } finally {
      setLoading(false);
    }
  }, [network]);

  useEffect(() => {
    fetchFeeData();
  }, [fetchFeeData]);

  return {
    feeData,
    congestionData,
    loading,
    error,
    refetch: fetchFeeData
  };
};