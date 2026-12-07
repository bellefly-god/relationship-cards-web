const PATHS: Record<string, string> = {
  home: "M3 10l9-7 9 7v10H3Z M9 20v-6h6v6",
  cards: "M8 3h12v15 M4 6h13v15H4z M7 12c0-2 2-3 3-1 1-2 4-1 4 1s-2 4-4 5c-2-1-3-3-3-5z",
  gacha: "M7 17a7 7 0 1 1 10 0l2 4H5z M12 16h.01 M9 12h.01 M15 10h.01 M10 7h4",
  plaza: "M3 5q9 3 18 0 M4 9h16 M7 7v14 M17 7v14 M5 12h14",
  user: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2",
  heart: "M12 20s-9-5.5-9-11a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 5.5-9 11-9 11z",
  ring: "M12 4l3 3-3 3-3-3z M12 10a5 5 0 1 1 0 10 5 5 0 0 1 0-10z",
  people: "M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M5 20v-2q0-5 7-5t7 5v2 M4 14q-2 1-2 4m18-4q2 1 2 4",
  book: "M12 5v15 M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1z",
  moon: "M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z",
  work: "M3 8h18v12H3z M8 8V5h8v3 M3 13h18m-9 0v2",
  flower: "M12 11c-8 1-9-6-4-6 2 0 3 2 4 5-1-7 6-9 7-4q1 4-6 5 8 0 7 5t-8-3q0 8-4 7t-1-6q2-2 5-3z",
  star: "m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  sun: "M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10z M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2",
  flag: "M5 22V3q4-2 7 1t7 0v11q-4 2-7 0t-7 0",
  link: "M8 16l8-8 M7 13l-3 3a3 3 0 1 0 4 4l4-4m0-8 4-4a3 3 0 1 1 4 4l-3 3",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  cup: "M4 6h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z M17 7h2a3 3 0 0 1 0 6h-2 M3 21h18",
  spark: "M12 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z M15 15l6 6",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  left: "M20 12H4m6-6-6 6 6 6",
  chevron: "m6 9 6 6 6-6",
  plus: "M12 5v14M5 12h14",
  check: "m4 12 5 5L20 6",
  filter: "M3 6h18M6 12h12m-9 6h6",
  refresh: "M20 6v5h-5 M20 10a8 8 0 1 0-1 7",
  edit: "m4 16 12-12 4 4L8 20H4z",
  lock: "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M3 12h18M12 3q-7 9 0 18 7-9 0-18z",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 7v6l4 2",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  petal: "M4 2c12 1 18 7 15 15-2 8-13 4-15-15z",
  leaf: "M3 20Q0 1 21 3q1 18-18 17zm0 0 13-12",
  tape: "M3 6h18v12H3z",
  stamp: "M4 3h16v18H4z M12 16s-5-3-5-6 4-3 5-1c1-2 5-2 5 1s-5 6-5 6z",
  trash: "M4 7h16 M9 7V4h6v3 M6 7l1 14h10l1-14",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  copy: "M9 9h11v12H9z M5 15H3V3h12v2",
  external: "M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6",
  quote: "M9 7c-3 0-5 2-5 5s2 4 4 4 4-1 4-4c0-3-1-5-3-5z M20 7c-3 0-5 2-5 5s2 4 4 4 4-1 4-4c0-3-1-5-3-5z",
};

type IconProps = {
  name: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
};

export function Icon({ name, size = 20, className, strokeWidth = 1.8 }: IconProps) {
  const d = PATHS[name] ?? PATHS.spark;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}
