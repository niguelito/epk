const paths = {
  arrow: "M3.5 8h12m-5-5 5 5-5 5",
  "arrow-up-right": "M4 12 12 4M4.5 4H12v7.5",
  download: "M8 2v8m-3-3 3 3 3-3M2.5 11.5V14h11v-2.5",
  menu: "M2 4.5h12M2 8h12M2 11.5h12",
  close: "m3.5 3.5 9 9m0-9-9 9",
  play: "m5.5 3 7 5-7 5z",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d={paths[name]} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
