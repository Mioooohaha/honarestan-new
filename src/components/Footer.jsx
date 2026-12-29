import { fields } from '../data/fields';
import { brandLinkLabel, mapUrl, navItems, school } from '../data/school';
import { getCurrentPersianYear } from '../lib/format';
import Icon from './Icon';
import Logo from './Logo';

const currentYear = getCurrentPersianYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="brand-link" aria-label={brandLinkLabel}>
              <Logo tone="light" />
            </a>
            <p>
              آموزشی برای دانستن، مهارتی برای ساختن. همراه هنرجویان در مسیر تبدیل دانش
              به توانایی و ساختن آینده‌ای حرفه‌ای.
            </p>
          </div>

          <nav className="footer__col" aria-label="دسترسی سریع">
            <h2 className="footer__title">دسترسی سریع</h2>
            <ul className="footer__links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href="#admission">پذیرش و ثبت‌نام</a>
              </li>
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__title">رشته‌های تحصیلی</h2>
            <ul className="footer__links">
              {fields.map((field) => (
                <li key={field.id}>
                  <a href="#fields">{field.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--address">
            <h2 className="footer__title">نشانی هنرستان</h2>
            <p className="footer__address">
              <Icon name="mapPin" size={19} />
              <span>{school.address}</span>
            </p>
            <a
              className="footer__map-link"
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>مشاهده در نقشه</span>
              <Icon name="externalLink" size={15} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {currentYear} {school.name}. تمامی حقوق محفوظ است.
          </p>
          <a href="#home" className="footer__to-top">
            <span>بازگشت به بالای صفحه</span>
            <Icon name="arrowUp" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
