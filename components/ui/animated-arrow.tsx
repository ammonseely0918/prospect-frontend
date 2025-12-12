import React from "react";

interface ArrowWithGradientProps {
  fromColor?: string;
  toColor?: string;
}

const AnimatedArrow: React.FC<ArrowWithGradientProps> = ({
  fromColor = "#1E3454",
  toColor = "#8a9bbc",
}) => {
  const gradientId = `animatedGradient-${fromColor}-${toColor}`.replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg
      className="w-44 h-4"
      viewBox="0 0 180 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={fromColor}>
            <animate attributeName="stop-color" values={`${fromColor};${toColor};${fromColor}`} dur="3s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor={toColor}>
            <animate attributeName="stop-color" values={`${toColor};${fromColor};${toColor}`} dur="3s" repeatCount="indefinite" />
          </stop>
        </linearGradient>
      </defs>

      {/* Arrowhead */}
      <path
        d="M0,1 L16,7 L0,13 Z"
        fill={`url(#${gradientId})`}
      />

      {/* Line */}
      <rect x="14" y="6" width="164" height="2" fill={`url(#${gradientId})`} />
    </svg>
  );
};

export default AnimatedArrow;
