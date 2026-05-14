import { cn } from '@/lib/utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

/**
 * Product Feature Card — Porcelain surface, 24px radius, subtle elevation.
 * Default padding aims for the spec's 40px card padding at the `lg` size.
 */
export function Card({ children, className, hover = false, padding = 'md' }: CardProps) {
  const paddings = {
    none: '',
    sm: 'p-5',
    md: 'p-6',
    lg: 'p-10',
  };

  return (
    <div
      className={cn(
        hover ? 'glass-card-hover' : 'glass-card',
        paddings[padding],
        className,
      )}
    >
      {children}
    </div>
  );
}
