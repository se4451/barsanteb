// File: src/components/ui/logo-moon.tsx
import React from 'react';

interface LogoMoonProps {
  className?: string; // کلاس‌های Tailwind از والد
}

export const LogoMoon: React.FC<LogoMoonProps> = ({ className }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* مثال ساده لوگوی ماه */}
      <circle cx="50" cy="50" r="50" fill="url(#moonGradient)" />
      <defs>
        <linearGradient id="moonGradient" x1="0" y1="50" x2="100" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EFEDFF" />
          <stop offset="1" stopColor="#EDFEF2" />
        </linearGradient>
      </defs>
    </svg>
  );
};
