import React from 'react';
import { Ticket } from 'lucide-react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
}

const Logo: React.FC<LogoProps> = ({ size = 'medium' }) => {
  const sizes = {
    small: 20,
    medium: 24,
    large: 32,
  };

  return (
    <div className="relative">
      <div className="bg-primary p-1 rounded-md">
        <Ticket size={sizes[size]} className="text-white" />
      </div>
      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald rounded-full border-2 border-white dark:border-jet" />
    </div>
  );
};

export default Logo;