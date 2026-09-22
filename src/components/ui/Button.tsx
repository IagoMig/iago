import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  asLink = false,
  href,
  target,
  rel,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 select-none cursor-pointer text-center';
  
  const sizeStyles = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm tracking-tight',
    lg: 'px-7 py-3 text-base tracking-tight',
  };

  const variantStyles = {
    primary: 'bg-white text-black hover:bg-neutral-200 shadow-[0_2px_15px_rgba(255,255,255,0.18)] active:scale-[0.98]',
    secondary: 'bg-[#111111] text-white border border-white/15 hover:border-white/40 hover:bg-[#181818] active:scale-[0.98]',
    ghost: 'bg-transparent text-neutral-400 hover:text-white transition-colors',
  };

  const classes = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (asLink && href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
