import { cn } from '../../lib/utils';

interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  active?: boolean;
}

export function Pill({ className, active = false, ...props }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-[#e5e7eb] transition-all duration-200',
        active ? 'bg-white/10 text-white shadow-glow' : 'bg-white/5 text-[#d1d5db] hover:border-white/20',
        className
      )}
      {...props}
    />
  );
}
