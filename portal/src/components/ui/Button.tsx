import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline';
};

export function Button({ variant = 'primary', className = '', ...props }: Props) {
  const base = 'inline-flex items-center justify-center rounded px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    primary: 'bg-sky-600 hover:bg-sky-700 text-white',
    outline: 'border border-sky-600 text-sky-700 hover:bg-sky-50',
  } as const;
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

