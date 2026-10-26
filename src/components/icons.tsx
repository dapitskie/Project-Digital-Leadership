import type { SVGProps } from "react";

type IconName =
  | "arrow"
  | "pin"
  | "instagram"
  | "menu"
  | "close"
  | "clock"
  | "coffee"
  | "plus";

export function Icon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M6 18 18 6" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    coffee: (
      <>
        <path d="M4 8h13v6a6.5 6.5 0 0 1-13 0V8ZM17 9h2a3 3 0 1 1 0 6h-2M3 21h16M7 2v2M12 2v2" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export function MahjongArt() {
  return (
    <svg
      className="mahjong-art"
      viewBox="0 0 560 440"
      fill="none"
      role="img"
      aria-label="Ilustrasi tiga keping mahjong berwarna krem dan hijau"
    >
      <ellipse
        cx="280"
        cy="354"
        rx="196"
        ry="25"
        fill="#392c26"
        opacity=".09"
      />
      <g transform="rotate(-18 192 245)">
        <rect x="104" y="130" width="143" height="205" rx="13" fill="#274b3e" />
        <rect
          x="104"
          y="116"
          width="143"
          height="205"
          rx="13"
          fill="#e4d5b9"
          stroke="#d1bda0"
        />
        <rect
          x="115"
          y="125"
          width="121"
          height="183"
          rx="7"
          fill="#f9f3e5"
          stroke="#e8dcc7"
        />
        {[0, 1, 2].map((row) =>
          [0, 1].map((col) => (
            <g
              key={`${row}-${col}`}
              transform={`translate(${144 + col * 62} ${164 + row * 52})`}
            >
              <circle r="14" stroke="#7e303b" strokeWidth="4" />
              <circle r="5" fill="#7e303b" />
            </g>
          )),
        )}
      </g>
      <g transform="rotate(17 360 238)">
        <rect x="300" y="111" width="143" height="205" rx="13" fill="#274b3e" />
        <rect
          x="300"
          y="97"
          width="143"
          height="205"
          rx="13"
          fill="#e4d5b9"
          stroke="#d1bda0"
        />
        <rect
          x="311"
          y="106"
          width="121"
          height="183"
          rx="7"
          fill="#f9f3e5"
          stroke="#e8dcc7"
        />
        {[0, 1, 2].map((col) => (
          <g key={col} transform={`translate(${337 + col * 35} 151)`}>
            <path
              d="M0 0v77M-6 2h12M-6 28h12M-6 53h12M-6 77h12"
              stroke="#315a46"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="m-7 17 7-6 7 6m-14 26 7-6 7 6m-14 26 7-6 7 6"
              stroke="#315a46"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>
      <g transform="rotate(-3 277 272)">
        <rect x="207" y="166" width="151" height="213" rx="13" fill="#274b3e" />
        <rect
          x="207"
          y="151"
          width="151"
          height="213"
          rx="13"
          fill="#e4d5b9"
          stroke="#d1bda0"
        />
        <rect
          x="218"
          y="161"
          width="129"
          height="189"
          rx="7"
          fill="#fff9ed"
          stroke="#e8dcc7"
        />
        <path
          d="M247 212h71v59h-71zM282 187v127"
          stroke="#7e303b"
          strokeWidth="10"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="m105 75 3 12 12 3-12 3-3 12-3-12-12-3 12-3 3-12ZM457 317l3 10 10 3-10 3-3 10-3-10-10-3 10-3 3-10Z"
        fill="#7e303b"
      />
      <path
        d="M416 66c30 2 53 20 57 45M424 53c35 2 64 22 69 54"
        stroke="#7e303b"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
