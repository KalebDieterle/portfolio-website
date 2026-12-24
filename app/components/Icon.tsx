const paths = {
  search: "M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12Zm4.3-1.7L17 17",
  project: "M3 7V5.5C3 4.7 3.7 4 4.5 4h3L9.5 6H15.5c.8 0 1.5.7 1.5 1.5v7c0 .8-.7 1.5-1.5 1.5h-11c-.8 0-1.5-.7-1.5-1.5V7Z",
  work: "M7 6V4.8c0-.7.6-1.3 1.3-1.3h3.4c.7 0 1.3.6 1.3 1.3V6M4.5 6h11c.8 0 1.5.7 1.5 1.5v7c0 .8-.7 1.5-1.5 1.5h-11c-.8 0-1.5-.7-1.5-1.5v-7C3 6.7 3.7 6 4.5 6ZM3 10.5h14",
  school: "M10 4 2.5 7.5 10 11l7.5-3.5L10 4ZM5.5 9v4c1 1.2 2.6 2 4.5 2s3.5-.8 4.5-2V9",
  contact: "M4.5 5h11c.8 0 1.5.7 1.5 1.5v7c0 .8-.7 1.5-1.5 1.5h-11c-.8 0-1.5-.7-1.5-1.5v-7C3 5.7 3.7 5 4.5 5Zm-1 1.5L10 11l6.5-4.5",
  clock: "M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM10 6v4.2l2.6 1.6",
  price: "M3 14.5 7.5 10l3 2.5L17 6M12.5 6H17v4.5",
  tag: "M3.5 4.5v5.2l7 7 6-6-7-7H4.5a1 1 0 0 0-1 1ZM7 7.5h.01",
  page: "M5.5 3h6l3.5 3.5V17h-9.5V3ZM8 10h4.5M8 13h4.5",
  down: "M10 4v12M5 11l5 5 5-5",
  next: "M8 5l5 5-5 5",
  grid: "M3.5 3.5h13v13h-13ZM3.5 8h13M3.5 12.3h13M8 3.5v13M12.3 3.5v13",
  source: "M4 13.5v1.5c0 .8.7 1.5 1.5 1.5h9c.8 0 1.5-.7 1.5-1.5v-1.5M10 3.5v9M6.5 9.5 10 13l3.5-3.5",
  step: "M4 10h12M4 5.5h12M4 14.5h12M7.5 4v3M12.5 8.5v3M6 13v3",
  output: "M4 4h12c.6 0 1 .4 1 1v7.5c0 .6-.4 1-1 1H4c-.6 0-1-.4-1-1V5c0-.6.4-1 1-1ZM7.5 16.5h5",
  replay: "M4.5 10a5.5 5.5 0 1 0 1.6-3.9M4.5 3.5v3.2h3.2",
  stop: "M6 6h8v8H6Z",
  back: "M11.5 5 6.5 10l5 5",
  out: "M7 5h8v8M15 5 5.5 14.5",
} as const;

export type IconName = keyof typeof paths;

export default function Icon({
  name,
  size = 16,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-none ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
