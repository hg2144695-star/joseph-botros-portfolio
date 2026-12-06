import React from 'react';
import { motion } from 'motion/react';

export const HoloStarPrism: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.9 }}
      animate={{
        opacity: 1,
        y: [0, -6, 0],
        rotate: [-2, 2, -2],
        scale: 1,
      }}
      transition={{
        opacity: { duration: 0.55, delay: 0.15 },
        scale: { duration: 0.55, delay: 0.15 },
        y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
        rotate: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={{ scale: 1.08, rotate: 8 }}
      className={`select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 140 140"
        className="h-full w-full drop-shadow-[0_14px_22px_rgba(17,17,17,0.22)]"
        fill="none"
      >
        <defs>
          <linearGradient id="star-rim" x1="15%" y1="5%" x2="90%" y2="95%">
            <stop offset="0%" stopColor="#d8d4ee" />
            <stop offset="32%" stopColor="#8f7cf7" />
            <stop offset="68%" stopColor="#3c3a46" />
            <stop offset="100%" stopColor="#d0cce4" />
          </linearGradient>
          <linearGradient id="star-face" x1="20%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#26262c" />
            <stop offset="45%" stopColor="#121216" />
            <stop offset="100%" stopColor="#08080b" />
          </linearGradient>
        </defs>

        {/* Extruded 3D thickness edge */}
        <path
          d="M72 12 C76 44, 96 64, 128 68 C96 72, 76 92, 72 124 C68 92, 48 72, 16 68 C48 64, 68 44, 72 12 Z"
          transform="translate(3.5, 4)"
          fill="url(#star-rim)"
        />

        {/* Glossy Obsidian Front Face */}
        <path
          d="M70 10 C74 42, 94 62, 126 66 C94 70, 74 90, 70 122 C66 90, 46 70, 14 66 C46 62, 66 42, 70 10 Z"
          fill="url(#star-face)"
          stroke="url(#star-rim)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Specular highlight curve */}
        <path
          d="M70 18 C72 42, 85 57, 108 63"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
};

export const HoloBoltPrism: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.9 }}
      animate={{
        opacity: 1,
        y: [0, 6, 0],
        rotate: [2, -2, 2],
        scale: 1,
      }}
      transition={{
        opacity: { duration: 0.55, delay: 0.22 },
        scale: { duration: 0.55, delay: 0.22 },
        y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
        rotate: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={{ scale: 1.08, rotate: -8 }}
      className={`select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 130 140"
        className="h-full w-full drop-shadow-[0_14px_22px_rgba(17,17,17,0.24)]"
        fill="none"
      >
        <defs>
          <linearGradient id="bolt-rim" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#9482f7" />
            <stop offset="45%" stopColor="#e4e0f2" />
            <stop offset="80%" stopColor="#52505d" />
            <stop offset="100%" stopColor="#c8c4dc" />
          </linearGradient>
          <linearGradient id="bolt-face" x1="25%" y1="10%" x2="80%" y2="90%">
            <stop offset="0%" stopColor="#26262c" />
            <stop offset="50%" stopColor="#121216" />
            <stop offset="100%" stopColor="#08080a" />
          </linearGradient>
        </defs>

        {/* Extruded 3D depth edge */}
        <path
          d="M78 14 L32 62 C27 67, 30 74, 37 74 L60 74 L44 124 C42 129, 48 132, 52 127 L98 76 C103 70, 100 63, 93 63 L70 63 L86 18 C88 13, 82 10, 78 14 Z"
          transform="translate(-4, 3.5)"
          fill="url(#bolt-rim)"
        />

        {/* Glossy Obsidian Front Face */}
        <path
          d="M78 14 L32 62 C27 67, 30 74, 37 74 L60 74 L44 124 C42 129, 48 132, 52 127 L98 76 C103 70, 100 63, 93 63 L70 63 L86 18 C88 13, 82 10, 78 14 Z"
          fill="url(#bolt-face)"
          stroke="url(#bolt-rim)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
};
