import { twMerge } from 'tailwind-merge'

// Basic cn util used by shadcn/ui
export function cn(...inputs: Array<string | undefined | null | false>): string {
  return twMerge(inputs.filter(Boolean).join(' '))
}

