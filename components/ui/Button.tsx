import { cn } from '../../lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'default' | 'sm';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type ButtonProps = BaseButtonProps &
  (React.ButtonHTMLAttributes<HTMLButtonElement> | React.AnchorHTMLAttributes<HTMLAnchorElement>) & {
    href?: string;
  };

function getButtonClasses(variant: ButtonVariant, size: ButtonSize) {
  const base =
    'inline-flex items-center justify-center rounded-full border border-white/10 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
  const variants = {
    primary: 'bg-accent text-white hover:bg-[#6d2ad0] shadow-glow',
    secondary: 'bg-white/5 text-[#f8fafc] hover:bg-white/10',
    ghost: 'bg-transparent text-white/80 hover:bg-white/10',
  };
  const sizes = {
    default: 'h-12 px-6',
    sm: 'h-10 px-4 text-xs',
  };
  return cn(base, variants[variant], sizes[size]);
}

export function Button({ href, variant = 'primary', size = 'default', className, ...props }: ButtonProps) {
  const classes = cn(getButtonClasses(variant, size), className);
  if (href) {
    return <a className={classes} href={href} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)} />;
  }
  return <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} />;
}
