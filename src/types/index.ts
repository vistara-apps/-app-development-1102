export interface FeeEstimate {
  fee: number; // in ETH
  estimatedTime: number; // in minutes
}

export interface FeeData {
  network: string;
  timestamp: number;
  slow: FeeEstimate;
  standard: FeeEstimate;
  fast: FeeEstimate;
}

export interface CongestionData {
  network: string;
  congestionLevel: 'low' | 'medium' | 'high';
  txPoolSize: number;
  avgBlockTime: number;
}

export interface UserSession {
  sessionId: string;
  userId?: string;
  timestamp: number;
  selectedCrypto: string;
  selectedFeeLevel: 'slow' | 'standard' | 'fast';
}