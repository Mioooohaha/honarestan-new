import Icon from './Icon';

/**
 * لینک دکمه‌ای قابل استفاده برای پیمایش درون‌صفحه‌ای یا نشانی بیرونی.
 * @param {{
 *   href: string,
 *   children: React.ReactNode,
 *   variant?: 'primary' | 'ghost' | 'white' | 'ghost-light',
 *   size?: 'md' | 'sm',
 *   icon?: string,
 *   external?: boolean,
 *   className?: string,
 * }} props
 */
export default function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  icon,
  external = false,
  className = '',
}) {
  const classes = ['btn', `btn--${variant}`, size === 'sm' ? 'btn--sm' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      {icon ? <Icon name={icon} size={18} className="btn__icon" /> : null}
    </a>
  );
}
