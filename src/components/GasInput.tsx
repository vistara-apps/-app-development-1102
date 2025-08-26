import React from 'react';
import { Fuel } from 'lucide-react';

interface GasInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  variant?: 'default' | 'withMax';
}

export const GasInput: React.FC<GasInputProps> = ({
  value,
  onChange,
  placeholder = "Enter amount",
  variant = 'default'
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-textPrimary">
        Transaction Amount
      </label>
      
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Fuel className="h-5 w-5 text-textSecondary" />
        </div>
        
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
        />
        
        {variant === 'withMax' && (
          <button
            onClick={() => onChange('max')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            MAX
          </button>
        )}
      </div>
      
      <p className="text-xs text-textSecondary">
        Amount affects total transaction cost calculation
      </p>
    </div>
  );
};