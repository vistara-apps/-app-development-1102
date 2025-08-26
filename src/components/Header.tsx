import React from 'react';
import { Zap, TrendingUp } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-surface shadow-sm border-b border-gray-100">
      <div className="container max-w-4xl mx-auto py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="display text-textPrimary">Gas Saver</h1>
              <p className="text-sm text-textSecondary">Navigate crypto transaction fees like a pro</p>
            </div>
          </div>
          <TrendingUp className="w-6 h-6 text-accent" />
        </div>
      </div>
    </header>
  );
};