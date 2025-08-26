import React from 'react';

interface FeeSliderProps {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  variant?: 'default' | 'range';
}

export const FeeSlider: React.FC<FeeSliderProps> = ({
  value,
  min,
  max,
  onChange,
  variant = 'default'
}) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm text-textSecondary">
        <span>Lower Fee</span>
        <span>Higher Fee</span>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={(max - min) / 100}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`
          }}
        />
        
        {/* Custom thumb styling */}
        <style jsx>{`
          .slider::-webkit-slider-thumb {
            appearance: none;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: #3b82f6;
            cursor: pointer;
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
          
          .slider::-moz-range-thumb {
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: #3b82f6;
            cursor: pointer;
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
        `}</style>
      </div>
      
      <div className="flex justify-between text-xs text-textSecondary">
        <span>{min.toFixed(6)} ETH</span>
        <span className="font-medium">{value.toFixed(6)} ETH</span>
        <span>{max.toFixed(6)} ETH</span>
      </div>
    </div>
  );
};