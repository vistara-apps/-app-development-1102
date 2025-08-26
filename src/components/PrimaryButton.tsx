import React from 'react';
import { Loader2 } from 'lucide-react';

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'loading';
  disabled?: boolean;
  className?: string;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  onClick,
  variant = 'default',
  disabled = false,
  className = ''
}) => {
  const isLoading = variant === 'loading';

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        px-6 py-3 bg-primary text-white font-medium rounded-lg
        hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed
        transition-colors duration-150 ease-in-out
        flex items-center gap-2
        ${className}
      `}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
};