/**
 * هر فایل تصویری که داخل `src/assets/images` قرار بگیرد، در زمان ساخت
 * به‌صورت خودکار شناسایی و با نام بهینه‌شده در خروجی Vite قرار می‌گیرد.
 * اگر فایلی وجود نداشته باشد، هیچ import شکسته‌ای ساخته نمی‌شود.
 */
const imageModules = import.meta.glob(
  '../assets/images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
);

const imagesByBaseName = Object.entries(imageModules).reduce((map, [path, url]) => {
  const fileName = path.split('/').pop() ?? '';
  const baseName = fileName.replace(/\.[^.]+$/, '').toLowerCase();
  map[baseName] = url;
  return map;
}, {});

/**
 * آدرس تصویر مربوط به یک قاب را برمی‌گرداند؛ در صورت نبودن فایل، null.
 * پسوند فایل در نام‌گذاری اجباری نیست؛ مثلاً هم `hero-school-building.jpg`
 * و هم `hero-school-building.webp` برای یک قاب شناسایی می‌شوند.
 * @param {string | undefined} fileName
 * @returns {string | null}
 */
export function getImageUrl(fileName) {
  if (!fileName) return null;
  const baseName = fileName.replace(/\.[^.]+$/, '').toLowerCase();
  return imagesByBaseName[baseName] ?? null;
}
