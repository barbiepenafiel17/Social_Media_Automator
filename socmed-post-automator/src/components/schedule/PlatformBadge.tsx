import React from 'react';

export type Platform = 'TWITTER' | 'META' | 'LINKEDIN';

export interface PlatformBadgeProps {
  platform: Platform | string;
  size?: 'sm' | 'md';
}

export const PlatformBadge: React.FC<PlatformBadgeProps> = ({ 
  platform, 
  size = 'sm' 
}) => {
  const getColors = (platform: string) => {
    switch (platform) {
      case 'TWITTER':
        return {
          bg: '#1DA1F2',
          text: 'white',
          label: 'Twitter'
        };
      case 'META':
        return {
          bg: '#4267B2',
          text: 'white',
          label: 'Meta'
        };
      case 'LINKEDIN':
        return {
          bg: '#0077B5',
          text: 'white',
          label: 'LinkedIn'
        };
      default:
        return {
          bg: '#6B7280',
          text: 'white',
          label: platform
        };
    }
  };

  const colors = getColors(platform);
  
  return (
    <div 
      className={`
        inline-flex items-center rounded-full
        ${size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'}
      `}
      style={{
        backgroundColor: colors.bg,
        color: colors.text
      }}
    >
      {size === 'md' ? (
        colors.label
      ) : (
        <div className="w-2 h-2 rounded-full bg-white"></div>
      )}
    </div>
  );
};
