import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'surface';
}

export function Card({ className, variant = 'glass', ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-white/10 bg-card p-6 shadow-soft backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1',
        variant === 'surface' && 'bg-surface border-white/5',
        className
      )}
      {...props}
    />
  );
}
