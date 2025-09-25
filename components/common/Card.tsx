
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  const cardClasses = `bg-surface border border-border rounded-xl shadow-lg w-full ${className}`;
  return (
    <div className={cardClasses}>
      {children}
    </div>
  );
};
