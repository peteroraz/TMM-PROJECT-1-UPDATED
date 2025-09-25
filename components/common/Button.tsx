
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', size = 'md', ...props }) => {
  const baseClasses = "inline-flex items-center justify-center font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background";
  
  const variantClasses = {
    primary: 'bg-primary text-background hover:bg-primary-hover focus:ring-primary',
    secondary: 'bg-secondary text-text-primary hover:bg-border focus:ring-primary',
  };

  const sizeClasses = {
      md: 'px-4 py-2 text-sm',
      lg: 'px-8 py-3 text-base',
  };
  
  const disabledClasses = "disabled:opacity-50 disabled:cursor-not-allowed";

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses}`;

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
