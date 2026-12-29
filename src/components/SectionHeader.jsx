/**
 * سربرگ یکنواخت همه بخش‌های سایت.
 * @param {{
 *   id?: string,
 *   eyebrow: string,
 *   title: React.ReactNode,
 *   description?: React.ReactNode,
 *   theme?: 'on-light' | 'on-dark',
 *   layout?: 'stack' | 'split',
 *   className?: string,
 * }} props
 */
export default function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  theme = 'on-light',
  layout = 'stack',
  className = '',
}) {
  return (
    <div
      className={`section-head section-head--${layout} section-head--${theme} ${className}`.trim()}
      data-reveal
    >
      <div className="section-head__main">
        <span className="section-head__eyebrow">
          <span className="section-head__eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="section-head__title" id={id}>
          {title}
        </h2>
      </div>
      {description ? <p className="section-head__desc">{description}</p> : null}
    </div>
  );
}
