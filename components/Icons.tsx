export function ChatIcon() {
  // A message bubble with a handset: reads as "message us" without copying a brand mark.
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.1c.2-.4.5-.4.8-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.3 0 .5.5.9 1.3 1.7 2.3 2.2.2.1.3.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.8-.5.4-1.2.6-1.9.5-2.6-.6-4.6-2.6-5.2-5.1-.1-.7.1-1.3.5-1.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

const line = { stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path d="m6 9 6 6 6-6" {...line} strokeWidth={2} />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" {...line} />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" {...line} />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" {...line} />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" {...line} />
      <circle cx="12" cy="9.5" r="2.5" {...line} />
    </svg>
  );
}

/** Service icons: drawn in the map's own vocabulary (lines, stations, interchanges). */
export function ServiceIcon({ kind }: { kind: "setup" | "activation" | "pro" | "attest" | "trademark" | "residency" }) {
  const paths: Record<typeof kind, React.ReactNode> = {
    setup: (
      <>
        <path d="M3 17h5l4-8h9" {...line} />
        <rect x="6" y="14.5" width="5" height="5" rx="2.5" {...line} />
        <circle cx="19" cy="9" r="2" {...line} />
      </>
    ),
    activation: (
      <>
        <path d="M5 4v16" {...line} />
        <circle cx="5" cy="7" r="1.6" {...line} />
        <path d="M9 7h10M9 12h10M9 17h6" {...line} />
        <circle cx="5" cy="17" r="1.6" {...line} />
      </>
    ),
    pro: (
      <>
        <circle cx="12" cy="12" r="7.5" {...line} />
        <circle cx="12" cy="4.5" r="1.8" {...line} />
        <circle cx="19.5" cy="12" r="1.8" {...line} />
        <circle cx="12" cy="19.5" r="1.8" {...line} />
      </>
    ),
    attest: (
      <>
        <path d="M7 3h7l4 4v14H7z" {...line} />
        <path d="M14 3v4h4M10 12h5M10 16h3" {...line} />
      </>
    ),
    trademark: (
      <>
        <circle cx="12" cy="12" r="8.5" {...line} />
        <path d="M8 9h5M10.5 9v6.5M14 15.5V9l1.8 3 1.7-3v6.5" {...line} />
      </>
    ),
    residency: (
      <>
        <path d="M4 11 12 4l8 7v9H4z" {...line} />
        <path d="M10 20v-5h4v5" {...line} />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}
