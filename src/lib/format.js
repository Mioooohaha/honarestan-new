const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * تبدیل ارقام لاتین به ارقام فارسی برای نمایش در رابط کاربری.
 * @param {string | number} value
 * @returns {string}
 */
export function toPersianDigits(value) {
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

/**
 * سال خورشیدی جاری را با ارقام فارسی برمی‌گرداند (برای کپی‌رایت فوتر).
 * @returns {string}
 */
export function getCurrentPersianYear() {
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).format(
      new Date(),
    );
  } catch {
    return '۱۴۰۵';
  }
}
