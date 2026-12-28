import type { ReactNode } from 'react';

const variants = {
  primary: 'bg-primary text-background hover:bg-primary/85',
  secondary: 'border border-primary/60 text-primary hover:bg-primary/10',
} as const;

interface ButtonLinkProps {
  href: string;
  variant: keyof typeof variants;
  children: ReactNode;
}

/** Link para fora do site, sempre em outra aba. */
export function ButtonLink({ href, variant, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 font-medium ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
