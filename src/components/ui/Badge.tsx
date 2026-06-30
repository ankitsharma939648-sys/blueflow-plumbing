import React from 'react';
import { Shield, Award, Clock, CheckCircle } from 'lucide-react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'success' | 'dark' | 'outline' | 'white' | 'glass';
  icon?: 'shield' | 'award' | 'clock' | 'check';
  size?: 'sm' | 'md';
  className?: string;
}

const iconMap = {
  shield: Shield,
  award: Award,
  clock: Clock,
  check: CheckCircle,
};

const variantStyles: Record<string, string> = {
  primary: 'bg-primary/10 text-primary border border-primary/20',
  accent: 'bg-accent/10 text-accent border border-accent/20',
  success: 'bg-success/10 text-success border border-success/20',
  dark: 'bg-dark/10 text-dark border border-dark/20',
  outline: 'bg-white text-dark border border-light-gray',
  white: 'bg-white text-primary border border-white',
  glass: 'bg-white/10 text-white border border-white/20',
};

const sizeStyles: Record<string, string> = {
  sm: 'px-3 py-1 text-xs gap-1',
  md: 'px-4 py-1.5 text-sm gap-1.5',
};

export default function Badge({
  children,
  variant = 'primary',
  icon,
  size = 'sm',
  className = '',
}: BadgeProps) {
  const IconComponent = icon ? iconMap[icon] : null;

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {IconComponent && <IconComponent className="w-3.5 h-3.5" />}
      {children}
    </span>
  );
}
