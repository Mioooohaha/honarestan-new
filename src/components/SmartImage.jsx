import { useEffect, useState } from 'react';
import { imageSlots } from '../data/imageSlots';
import { getImageUrl } from '../lib/images';
import ImagePlaceholder from './ImagePlaceholder';

/**
 * تصویر هوشمند یک قاب:
 * - اگر فایل واقعی در `src/assets/images` موجود باشد، آن را با ابعاد پایدار،
 *   lazy loading (به‌جز تصویر اصلی) و fallback در صورت خطا نمایش می‌دهد.
 * - در غیر این صورت، بدون هیچ درخواست شبکه‌ای، جای‌نگهدارنده خالی را نشان می‌دهد.
 * @param {{
 *   slot?: keyof typeof imageSlots,
 *   data?: { fileName: string, title: string, recommendedSize?: string, alt: string },
 *   priority?: boolean,
 *   sizes?: string,
 *   variant?: 'default' | 'compact',
 *   className?: string,
 * }} props
 */
export default function SmartImage({
  slot,
  data,
  priority = false,
  sizes,
  variant = 'default',
  className = '',
}) {
  const slotData = data ?? (slot ? imageSlots[slot] : null);
  const url = slotData ? getImageUrl(slotData.fileName) : null;
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [url]);

  if (!slotData) {
    if (import.meta.env.DEV) {
      console.warn(`[SmartImage] قاب تصویر «${slot}» در imageSlots تعریف نشده است.`);
    }
    return null;
  }

  const showPlaceholder = !url || failed || !loaded;

  return (
    <div className={`smart-image ${loaded && !failed ? 'is-loaded' : ''} ${className}`.trim()}>
      {showPlaceholder ? (
        <ImagePlaceholder
          fileName={slotData.fileName}
          title={slotData.title}
          recommendedSize={slotData.recommendedSize}
          variant={variant}
        />
      ) : null}
      {url && !failed ? (
        <img
          src={url}
          alt={slotData.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          sizes={sizes}
          draggable="false"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      ) : null}
    </div>
  );
}
