type P = { size?: number; className?: string };

const base = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className,
});

export const ArrowLeft = ({ size = 16, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);

export const ArrowRight = ({ size = 16, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const ChevronDown = ({ size = 12, className }: P) => (
  <svg {...base(size, className)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Close = ({ size = 12, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Check = ({ size = 12, className }: P) => (
  <svg {...base(size, className)} strokeWidth={2.2}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
