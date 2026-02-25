'use client';

import Link from 'next/link';

interface LogoProps {
  className?: string;
  href?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'text-2xl',
  md: 'text-3xl',
  lg: 'text-4xl',
};

export default function Logo({ className = '', href = '/', size = 'md' }: LogoProps) {
  const content = (
    <span className={`font-serif italic tracking-widest text-charcoal ${sizeMap[size]} ${className}`}>
      La Pizzaia
    </span>
  );
  if (!href) return content;
  return <Link href={href}>{content}</Link>;
}
