'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DeepDiveProps {
  title: string;
  description?: string;
  children?: ReactNode;
  icon?: ReactNode;
  className?: string;
  variant?: 'default' | 'outlined' | 'filled';
}

export default function DeepDive({
  title,
  description,
  children,
  icon,
  className,
  variant = 'default',
}: DeepDiveProps) {
  const variantStyles = {
    default: 'bg-white border border-border shadow-sm',
    outlined: 'bg-transparent border-2 border-primary',
    filled: 'bg-primary/10 border border-primary/20',
  };

  return (
    <div
      className={cn(
        'rounded-xl p-6 transition-all duration-200 hover:shadow-md',
        variantStyles[variant],
        className
      )}
    >
      <div className="flex items-start gap-4">
        {icon && (
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            {icon}
          </div>
        )}
        <div className="flex-1 space-y-2">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
          {children && <div className="mt-4">{children}</div>}
        </div>
      </div>
    </div>
  );
}
