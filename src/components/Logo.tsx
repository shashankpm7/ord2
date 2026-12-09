import React from 'react';

interface LogoProps {
  showFullName?: boolean;
  size?: 'sm' | 'md' | 'lg';
  plain?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  plain = false,
  className = '',
}) => {
  const heightClass = plain
    ? size === 'sm'
      ? 'h-12 sm:h-14'
      : size === 'lg'
        ? 'h-16 sm:h-20'
        : 'h-14 sm:h-16 md:h-[72px]'
    : size === 'sm'
      ? 'h-7 sm:h-8'
      : size === 'lg'
        ? 'h-12 sm:h-14'
        : 'h-9 sm:h-10';

  if (plain) {
    return (
      <span className={`inline-flex shrink-0 items-center select-none ${className}`}>
        <img
          src="/ORDLogo.svg"
          alt="Oman Roads and Dams Engineering LLC"
          className={`${heightClass} w-auto object-contain transition-all duration-300`}
          draggable={false}
        />
      </span>
    );
  }

  const paddingClass =
    size === 'sm'
      ? 'px-2.5 py-1 rounded-lg'
      : size === 'lg'
        ? 'px-4 py-2 rounded-2xl'
        : 'px-3 py-1.5 rounded-xl';

  return (
    <span
      className={`inline-flex shrink-0 items-center bg-white/95 ring-1 ring-white/20 shadow-[0_2px_12px_rgba(0,0,0,0.35)] select-none transition-all duration-300 ${paddingClass} ${className}`}
    >
      <img
        src="/ORDLogo.svg"
        alt="Oman Roads and Dams Engineering LLC"
        className={`${heightClass} w-auto object-contain transition-all duration-300`}
        draggable={false}
      />
    </span>
  );
};
