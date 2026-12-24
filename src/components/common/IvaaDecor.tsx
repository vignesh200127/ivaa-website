export function RotatingSunshine({
  className = "",
  size = 44,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`ivaa-sun-wrap inline-flex items-center justify-center ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        className="ivaa-sun-spin overflow-visible"
      >
        <circle cx="24" cy="24" r="9.5" fill="#F9BA00" />
        <g
          stroke="#F9BA00"
          strokeWidth="3.2"
          strokeLinecap="round"
          className="ivaa-sun-rays"
        >
          <line x1="24" y1="4" x2="24" y2="9.5" />
          <line x1="24" y1="38.5" x2="24" y2="44" />
          <line x1="4" y1="24" x2="9.5" y2="24" />
          <line x1="38.5" y1="24" x2="44" y2="24" />
          <line x1="9.9" y1="9.9" x2="13.8" y2="13.8" />
          <line x1="34.2" y1="34.2" x2="38.1" y2="38.1" />
          <line x1="38.1" y1="9.9" x2="34.2" y2="13.8" />
          <line x1="13.8" y1="34.2" x2="9.9" y2="38.1" />
        </g>
      </svg>
    </span>
  );
}

export function GrowingLeaves({
  className = "",
  size = 46,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      data-scroll="fade"
      className={`ivaa-leaves pointer-events-none inline-flex items-center justify-center ${className}`}
    >
      <svg width={size} height={size} viewBox="0 0 56 50" fill="none">
        <path
          d="M26 45C10 37 4 21 7 6C21 9 29 23 26 45Z"
          fill="#226A3B"
          className="ivaa-leaf-sway-a"
        />
        <path
          d="M28 45C28 24 37 11 50 4C51 19 44 36 28 45Z"
          fill="#769B3A"
          className="ivaa-leaf-sway-b"
        />
      </svg>
    </span>
  );
}

export function FlyingPaperPlane({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`ivaa-plane-wrap pointer-events-none inline-flex items-center ${className}`}
    >
      <svg width="96" height="44" viewBox="0 0 96 44" fill="none" className="overflow-visible">
        <path
          d="M4 34C22 36 38 22 58 18"
          stroke="#226A3B"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        <g className="ivaa-plane-glide">
          <path d="M58 18L90 8L74 30L67 22L58 18Z" fill="#F9BA00" />
          <path d="M90 8L67 22L69 30L74 24" fill="#F17E59" />
        </g>
      </svg>
    </span>
  );
}

export function RainbowReveal({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-scroll="fade"
      className={`ivaa-rainbow pointer-events-none inline-flex ${className}`}
    >
      <svg width="112" height="62" viewBox="0 0 112 62" fill="none">
        <path
          d="M10 56A46 46 0 0 1 102 56"
          stroke="#F17E59"
          strokeWidth="6.5"
          strokeLinecap="round"
          className="ivaa-rainbow-arc"
          style={{ ["--arc-len" as string]: 145 }}
        />
        <path
          d="M20 56A36 36 0 0 1 92 56"
          stroke="#F9BA00"
          strokeWidth="6.5"
          strokeLinecap="round"
          className="ivaa-rainbow-arc"
          style={{ ["--arc-len" as string]: 115, animationDelay: "90ms" }}
        />
        <path
          d="M30 56A26 26 0 0 1 82 56"
          stroke="#769B3A"
          strokeWidth="6.5"
          strokeLinecap="round"
          className="ivaa-rainbow-arc"
          style={{ ["--arc-len" as string]: 84, animationDelay: "180ms" }}
        />
        <path
          d="M40 56A16 16 0 0 1 72 56"
          stroke="#4D8F92"
          strokeWidth="6.5"
          strokeLinecap="round"
          className="ivaa-rainbow-arc"
          style={{ ["--arc-len" as string]: 54, animationDelay: "260ms" }}
        />
      </svg>
    </span>
  );
}

export function BouncingBlocks({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`ivaa-blocks inline-flex items-end gap-1 ${className}`}
    >
      <svg width="64" height="44" viewBox="0 0 64 44" fill="none">
        <rect
          x="4"
          y="20"
          width="16"
          height="18"
          rx="4"
          fill="#F9BA00"
          className="ivaa-block-a"
        />
        <rect
          x="24"
          y="14"
          width="16"
          height="24"
          rx="4"
          fill="#4D8F92"
          className="ivaa-block-b"
        />
        <rect
          x="44"
          y="8"
          width="16"
          height="30"
          rx="4"
          fill="#F17E59"
          className="ivaa-block-c"
        />
      </svg>
    </span>
  );
}

export function FloatingCloud({
  className = "",
  width = 110,
}: {
  className?: string;
  width?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`ivaa-cloud pointer-events-none inline-flex ${className}`}
    >
      <svg width={width} height={Math.round(width * 0.52)} viewBox="0 0 120 62" fill="none">
        <path
          d="M28 52H95C105.5 52 114 43.8 114 33.5C114 23.8 106.4 15.9 96.8 15.1C93.2 6.8 84.9 1 75.2 1C63.8 1 54.3 9 52.1 19.7C49.6 18.6 46.8 18 43.8 18C32.9 18 24 26.8 24 37.6C24 38.4 24.1 39.2 24.2 40C15.1 40.9 8 46.1 8 52H28Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
