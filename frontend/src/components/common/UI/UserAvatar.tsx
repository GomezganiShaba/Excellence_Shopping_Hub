import React from 'react';
import classNames from 'classnames';

interface UserAvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ name, size = 'md', className }) => {
  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const initials = getInitials(name);

  // Generate a premium golden-copper color gradient based on name string sum
  const getGradientClass = (str: string) => {
    const charCodeSum = str.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const options = [
      'from-excellence-gold to-[#B3973E] text-white shadow-excellence-gold/20',
      'from-[#E5C158] to-[#997B2E] text-white shadow-excellence-gold/10',
      'from-[#D4B65A] to-[#806420] text-white shadow-excellence-gold/15',
    ];
    return options[charCodeSum % options.length];
  };

  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base font-bold',
  };

  return (
    <div
      className={classNames(
        'flex items-center justify-center rounded-full bg-gradient-to-tr shadow-sm border border-white/10 select-none font-semibold',
        sizes[size],
        getGradientClass(name),
        className
      )}
    >
      {initials}
    </div>
  );
};
