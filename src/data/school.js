export const school = {
  name: 'هنرستان فنی و حرفه‌ای هیئت امنایی شهید حسن طهرانی مقدم',
  shortName: 'هنرستان شهید حسن طهرانی مقدم',
  type: 'فنی و حرفه‌ای هیئت امنایی',
  address:
    'تهران، منطقه ۱۴، بزرگراه بسیج، ابتدای بلوار هجرت، حوالی میدان شهید کلاهدوز',
  region: 'تهران، منطقه ۱۴',
  landmarks: ['بزرگراه بسیج', 'بلوار هجرت', 'میدان شهید کلاهدوز'],
};

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${school.name}، ${school.address}`,
)}`;

export const brandLinkLabel = `${school.shortName} ${school.type} — بازگشت به ابتدای صفحه`;

export const navItems = [
  { id: 'home', label: 'خانه' },
  { id: 'about', label: 'درباره هنرستان' },
  { id: 'fields', label: 'رشته‌های تحصیلی' },
  { id: 'facilities', label: 'کارگاه‌ها و امکانات' },
  { id: 'gallery', label: 'گالری' },
  { id: 'contact', label: 'تماس' },
];
