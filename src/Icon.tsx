const shapes = {
  sprout: <path d="M5 21h14M12 21v-7C12 6 22 5 22 5c0 6-4 9-10 9Zm0 3C6 17 2 14 2 8c6 0 10 3 10 9Z"/>,
  play: <path d="m7 4 12 8-12 8Z" fill="currentColor"/>,
  pause: <path d="M8 5v14m8-14v14" strokeWidth="3"/>,
  drop: <path d="M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13ZM9 15q0 3 3 3"/>,
  gallery: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  fern: <path d="M4 21C7 9 12 6 20 3c-1 9-5 15-14 14m-1 2L17 6M8 16l1-6m0 5 7-1m-4-3 1-5m0 5 5-2"/>,
  flower: <><path d="M12 22C2 15 10 5 12 2c2 3 10 13 0 20Zm0 0C11 13 6 9 2 8c0 9 4 14 10 14Zm0 0c1-9 6-13 10-14 0 9-4 14-10 14Z"/><path d="M12 22V10M6 9 5 5l4 2m9 2 1-4-4 2"/></>,
  check: <path d="m4 12 5 5 11-11"/>,
  back: <path d="M3 10h11a6 6 0 0 1 0 12h-2M9 4l-6 6 6 6" transform="translate(0 -1)"/>,
  mutate: <><path d="M4 3c0 10 16 8 16 18M20 3C20 13 4 11 4 21M5 6h14M5 18h14M8 9h8M8 15h8" transform="rotate(40 12 12)"/></>,
  tune: <><path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></>,
  cloud: <path d="M7 18h10.5a4.5 4.5 0 0 0 .4-9A6.2 6.2 0 0 0 6 8.6 4.75 4.75 0 0 0 7 18Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 5l-1.5 1.5M5 19l1.5-1.5M19 19l-1.5-1.5"/></>,
  sunset: <path d="M2 16h20M6 20h12M6 16a6 6 0 0 1 12 0M12 3v3M3.5 7.5l2 2m13 0 2-2"/>,
  moon: <path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>,
  studio: <><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></>,
  hide: <path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>,
  show: <path d="M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6"/>,
  close: <path d="m5 5 14 14m0-14L5 19"/>,
  chevron: <path d="m7 10 5 5 5-5"/>,
  reset: <><path d="M3 10a9 9 0 1 0 2-4m-2-3v6h6"/></>,
}

export default function Icon({ name }: { name: keyof typeof shapes }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>
}
