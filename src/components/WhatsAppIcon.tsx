import React from 'react';

interface WhatsAppIconProps {
  className?: string;
  size?: number;
}

export const WhatsAppIcon: React.FC<WhatsAppIconProps> = ({ className = "w-5 h-5", size = 24 }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="waGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#25D366" />
          <stop offset="100%" stopColor="#128C7E" />
        </linearGradient>
      </defs>

      {/* Circle Background */}
      <circle cx="12" cy="12" r="11" fill="url(#waGradient)" />

      {/* Speech Bubble Path */}
      <path
        d="M12 4A8 8 0 0 0 5.08 16.03L4 20l4.08-1.07A8 8 0 1 0 12 4z"
        fill="white"
      />

      {/* Inner Phone Receiver Cutout */}
      <path
        d="M12.05 5.5a6.5 6.5 0 0 1 5.56 9.87l.3.45-2.2.58.59-2.16.44.29a6.5 6.5 0 1 1-4.69-8.99z"
        fill="none"
      />
      <path
        d="M15.42 13.56c-.22-.11-1.31-.65-1.51-.72-.2-.07-.35-.11-.5.11-.15.22-.58.72-.71.87-.13.15-.26.17-.48.06-.22-.11-.93-.34-1.78-1.09-.66-.58-1.1-1.3-1.23-1.52-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.64-.18-.43-.36-.37-.5-.38-.13-.01-.28-.01-.43-.01-.15 0-.39.06-.59.28-.2.22-.77.75-.77 1.83 0 1.08.79 2.12.9 2.27.11.15 1.55 2.37 3.76 3.32.53.23.94.37 1.26.47.53.17 1.01.15 1.39.09.43-.06 1.31-.54 1.5-1.06.18-.52.18-.97.13-1.06-.06-.09-.2-.15-.42-.26z"
        fill="#128C7E"
      />
    </svg>
  );
};
