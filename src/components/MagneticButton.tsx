import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'glass' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-5 py-2.5 text-xs'
      : size === 'lg'
        ? 'px-8 py-4 text-sm'
        : 'px-6 py-3 text-sm';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#FFC400] text-[#0A0A0A] border border-[#FFC400] hover:shadow-[0_0_36px_rgba(255,196,0,0.38)]'
      : variant === 'dark'
        ? 'bg-[#0A0A0A] text-white border border-[#0A0A0A] hover:border-black/40'
        : 'bg-white/[0.05] text-white border border-white/15 hover:border-[#FFC400]/60 hover:text-[#0A0A0A]';

  const sweepClasses =
    variant === 'primary'
      ? 'bg-[#FFD84D]'
      : variant === 'dark'
        ? 'bg-[#1D1D1D]'
        : 'bg-[#FFC400]';

  const sharedClasses = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-display font-semibold tracking-tight whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none ${sizeClasses} ${variantClasses} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0 ${sweepClasses}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
        {showArrow && (
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 24, mass: 0.4 }}
      className="inline-block"
      data-cursor="magnetic"
    >
      {href ? (
        <a href={href} onClick={onClick} aria-label={ariaLabel} className={sharedClasses}>
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
};
