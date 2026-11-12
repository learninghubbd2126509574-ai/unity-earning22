import React from 'react';

interface TelegramIconProps {
  className?: string;
  size?: number;
}

export const TelegramIcon: React.FC<TelegramIconProps> = ({ className = "w-5 h-5", size = 24 }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={className}
    >
      <defs>
        <linearGradient id="telegramGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2AABEE" />
          <stop offset="100%" stopColor="#229ED9" />
        </linearGradient>
      </defs>

      {/* Official Telegram Circle */}
      <circle cx="120" cy="120" r="120" fill="url(#telegramGradient)" />

      {/* Official Telegram Paper Airplane Path */}
      <path
        d="M98 175c-3.88 0-3.21-1.46-4.56-5.18L77.3 116.7 172.9 60"
        fill="#C8DAEA"
      />
      <path
        d="M98 175c3 0 4.33-1.37 6-3l16.4-15.93-20.4-12.37"
        fill="#A9C6E2"
      />
      <path
        d="M100 143.7l46.2 34.1c5.5 3.04 9.5 1.47 10.8-5.1l18.8-88.6c2-8.03-3-11.64-8.3-9.2L28.1 129.4c-7.8 3.12-7.7 7.48-1.4 9.4l35.8 11.2 83.1-52.4c3.9-2.37 7.5-1.1 4.5 1.5"
        fill="#FFFFFF"
      />
    </svg>
  );
};
