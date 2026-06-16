import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'small';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  children,
  className,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold transition-all duration-300 ease-out cursor-pointer';

  const variants = {
    primary:
      'bg-green-500 text-white px-6 py-3.5 rounded-pill hover:bg-green-600 hover:scale-[1.02] active:scale-[0.98]',
    secondary:
      'bg-black text-white dark:bg-white dark:text-black px-6 py-3.5 rounded-pill hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]',
    outline:
      'bg-transparent border border-black dark:border-white text-black dark:text-white px-6 py-3.5 rounded-pill hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black active:scale-[0.98]',
    small:
      'bg-green-500 text-white px-4 py-2 rounded-pill text-sm hover:bg-green-600 hover:scale-[1.02] active:scale-[0.98]',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
