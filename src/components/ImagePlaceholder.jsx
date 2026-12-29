import Icon from './Icon';

/**
 * جای‌نگهدارنده خالی تصویر با اندازه و نسبت مشخص.
 * پس از قرار گرفتن فایل واقعی در `src/assets/images`، این قاب به‌صورت
 * خودکار با عکس جایگزین می‌شود.
 * @param {{
 *   fileName: string,
 *   title: string,
 *   recommendedSize?: string,
 *   variant?: 'default' | 'compact',
 *   className?: string,
 * }} props
 */
export default function ImagePlaceholder({
  fileName,
  title,
  recommendedSize,
  variant = 'default',
  className = '',
}) {
  return (
    <div
      className={`image-placeholder image-placeholder--${variant} ${className}`.trim()}
      role="img"
      aria-label={`جای خالی تصویر: ${title}`}
      data-image-placeholder={fileName}
    >
      <span className="image-placeholder__pattern" aria-hidden="true" />
      <span className="image-placeholder__icon" aria-hidden="true">
        <Icon name="image" size={variant === 'compact' ? 20 : 24} />
      </span>
      <span className="image-placeholder__kicker">جای خالی تصویر</span>
      <strong className="image-placeholder__title">{title}</strong>
      <span className="image-placeholder__file" dir="ltr">
        {fileName}
      </span>
      {recommendedSize ? (
        <span className="image-placeholder__meta">ابعاد پیشنهادی: {recommendedSize}</span>
      ) : null}
    </div>
  );
}
