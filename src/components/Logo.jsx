import { useId } from 'react';

/**
 * نشان گرافیکی وب‌سایت (نشان رسمی مدرسه نیست) و نام هنرستان.
 * @param {{ tone?: 'dark' | 'light', className?: string }} props
 */
export default function Logo({ tone = 'dark', className = '' }) {
  const gradientId = `logo-${useId().replace(/:/g, '')}`;

  return (
    <span className={`brand brand--${tone} ${className}`.trim()}>
      <svg
        className="brand__mark"
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="4"
            y1="2"
            x2="44"
            y2="46"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#2B6FE8" />
            <stop offset="1" stopColor="#0B2142" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${gradientId})`} />
        <path
          d="M11 33.5 20 20l6.2 6.8L35 14"
          fill="none"
          stroke="#fff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="35" cy="14" r="3.4" fill="#8BC2FF" />
        <path
          d="M11 38h26"
          stroke="#8BC2FF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
      <span className="brand__text">
        <strong className="brand__name">هنرستان شهید حسن طهرانی مقدم</strong>{' '}
        <span className="brand__sub">فنی و حرفه‌ای هیئت امنایی</span>
      </span>
    </span>
  );
}
