import React from 'react';

export const DeltaXAsterisk: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className,
  size = 20,
  color = '#008ee6',
}) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <g transform="translate(0.833 0.833)">
      <path
        d="M 9.167 18.333 C 8.43 18.333 7.833 17.736 7.833 17 L 7.833 1.333 C 7.833 0.597 8.43 0 9.167 0 C 9.903 0 10.5 0.597 10.5 1.333 L 10.5 17 C 10.5 17.736 9.903 18.333 9.167 18.333 Z"
        fill={color}
      />
      <path
        d="M 2.685 15.648 C 2.164 15.128 2.164 14.284 2.685 13.763 L 13.763 2.685 C 14.284 2.164 15.128 2.164 15.648 2.685 C 16.169 3.206 16.169 4.05 15.648 4.57 L 4.57 15.648 C 4.05 16.169 3.206 16.169 2.685 15.648 Z"
        fill={color}
      />
      <path
        d="M 0 9.167 C 0 8.43 0.597 7.833 1.333 7.833 L 17 7.833 C 17.736 7.833 18.333 8.43 18.333 9.167 C 18.333 9.903 17.736 10.5 17 10.5 L 1.333 10.5 C 0.597 10.5 0 9.903 0 9.167 Z"
        fill={color}
      />
      <path
        d="M 2.685 2.685 C 3.206 2.164 4.05 2.164 4.57 2.685 L 15.648 13.763 C 16.169 14.284 16.169 15.128 15.648 15.648 C 15.128 16.169 14.284 16.169 13.763 15.648 L 2.685 4.57 C 2.164 4.05 2.164 3.206 2.685 2.685 Z"
        fill={color}
      />
    </g>
  </svg>
);

export const ArrowDownRightIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M3 3L11 11M11 11V4.5M11 11H4.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PlusIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2.5V13.5M2.5 8H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
