const icons = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </>
  ),
  arrowUp: (
    <>
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  graduation: (
    <>
      <path d="m2.5 9 9.5-4.8L21.5 9 12 13.8 2.5 9Z" />
      <path d="M6.5 11.2v4.3c1.6 1.3 3.4 2 5.5 2s3.9-.7 5.5-2v-4.3" />
      <path d="M21.5 9v5.2" />
    </>
  ),
  bookOpen: (
    <>
      <path d="M12 6.6C10.2 5.2 7.8 4.5 4 4.5v13c3.8 0 6.2.7 8 2.1 1.8-1.4 4.2-2.1 8-2.1v-13c-3.8 0-6.2.7-8 2.1Z" />
      <path d="M12 6.6v13" />
    </>
  ),
  nut: (
    <>
      <path d="m12 3 7.8 4.5v9L12 21l-7.8-4.5v-9L12 3Z" />
      <circle cx="12" cy="12" r="3.2" />
    </>
  ),
  cpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
    </>
  ),
  bolt: <path d="M13.4 2.8 5.5 13.1h5.6l-.5 8.1 7.9-10.6h-5.7l.6-7.8Z" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="6.4" strokeWidth="2.5" strokeDasharray="2.7 2.3" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  computer: (
    <>
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="M8.5 20.5h7M12 16.5v4" />
      <path d="m9.2 8.4-2.2 2.3 2.2 2.3M14.8 8.4l2.2 2.3-2.2 2.3" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V8.2L12 3.8l8 4.4V21" />
      <path d="M2.5 21h19M9.2 21v-5.2h5.6V21" />
      <path d="M8.5 10.5h.01M15.5 10.5h.01M8.5 13.6h.01M15.5 13.6h.01" strokeWidth="2.2" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="8.5" cy="9.3" r="1.5" />
      <path d="m4.5 17 4.3-4.3 3 3 2.6-2.6L20 17.6" />
    </>
  ),
  camera: (
    <>
      <path d="M4 7.5h3l1.4-2h7.2L17 7.5h3a1.5 1.5 0 0 1 1.5 1.5v9.5a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18.5V9A1.5 1.5 0 0 1 4 7.5Z" />
      <circle cx="12" cy="13.5" r="3.6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  spark: (
    <>
      <path d="M12 2.8c.8 5.2 3.2 7.6 8.4 8.4-5.2.8-7.6 3.2-8.4 8.4-.8-5.2-3.2-7.6-8.4-8.4 5.2-.8 7.6-3.2 8.4-8.4Z" />
      <path d="M19 16.5c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3Z" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3 19.5c.5-4 2.5-6 6-6s5.5 2 6 6" />
      <path d="M16 5.6a3 3 0 0 1 0 5.8M17.5 13.8c2 .7 3.2 2.6 3.5 5.7" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M12 3 5 5.7v5.6c0 4.4 2.8 7.5 7 9.7 4.2-2.2 7-5.3 7-9.7V5.7L12 3Z" />
      <path d="m9 12 2.2 2.2 4-4.2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  check: <path d="m5 12.5 4.3 4.3L19 7" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  externalLink: (
    <>
      <path d="M14 4h6v6M20 4l-8.5 8.5" />
      <path d="M18 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4.5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.6h.01" strokeWidth="2.2" />
    </>
  ),
  clipboardCheck: (
    <>
      <path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <rect x="8" y="3" width="8" height="4" rx="1.2" />
      <path d="m9 14 2.2 2.2 4.3-4.2" />
    </>
  ),
};

/**
 * مجموعه آیکون‌های خطی سبک و درون‌خطی؛ بدون وابستگی بیرونی.
 * @param {{ name: keyof typeof icons, size?: number, className?: string, strokeWidth?: number }} props
 */
export default function Icon({ name, size = 24, className = '', strokeWidth = 1.8 }) {
  const content = icons[name];

  if (!content) return null;

  return (
    <svg
      className={className}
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
    >
      {content}
    </svg>
  );
}
