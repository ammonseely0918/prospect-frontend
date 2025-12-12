"use client";

import React from "react";
import { motion } from "framer-motion";

const MotionG = motion("g");

interface AnimatedIconProps {
  startColor?: string;
  endColor?: string;
}

const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  startColor = "#d1d5db",
  endColor = "#1e3a8a",
}) => {
  const gradientId = `orbGradient-${startColor}-${endColor}`.replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className="flex items-center justify-center w-24 h-24">
      <svg
        viewBox="0 0 100 100"
        className="w-24 h-24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={gradientId} cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor={startColor} stopOpacity="0.1" />
            <stop offset="100%" stopColor={endColor} stopOpacity="0.05" />
          </radialGradient>
        </defs>

        <MotionG
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
          style={{ transformOrigin: "50% 50%" }}
        >
          <g transform="rotate(-45, 50, 50)">
            <circle
              cx={45}
              cy={50}
              r={30}
              fill={`url(#${gradientId})`}
              stroke={endColor}
              strokeOpacity="0.4"
              strokeWidth={1}
            />
            <circle
              cx={55}
              cy={50}
              r={30}
              fill={`url(#${gradientId})`}
              stroke={endColor}
              strokeOpacity="0.4"
              strokeWidth={1}
            />
            <g transform="translate(50, 20) scale(1.2)">
              <path
                d="M0,-8 L2,-2 L8,0 L2,2 L0,8 L-2,2 L-8,0 L-2,-2 Z"
                fill="#f59e0b"
                opacity="0.9"
              />
            </g>
          </g>
        </MotionG>
      </svg>
    </div>
  );
};

export default AnimatedIcon;
