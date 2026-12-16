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

export const User = ({ size = 16, className }: P) => (
  <svg {...base(size, className)} strokeWidth={1.8}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </svg>
);

export const ChatBubble = ({ size = 16, className }: P) => (
  <svg {...base(size, className)} strokeWidth={1.8}>
    <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l.9-4.1A8 8 0 1 1 20 12Z" />
  </svg>
);

export const Send = ({ size = 16, className }: P) => (
  <svg {...base(size, className)} strokeWidth={1.8}>
    <path d="M4 12 20 4l-6 16-3-7-7-1Z" />
  </svg>
);

export const Eye = ({ size = 16, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const EyeOff = ({ size = 16, className }: P) => (
  <svg {...base(size, className)}>
    <path d="M3 3l18 18M10.6 5.1A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.7 8.5 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
);

export const Alert = ({ size = 12, className }: P) => (
  <svg {...base(size, className)} strokeWidth={2}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5M12 16.5h.01" />
  </svg>
);