import { mapUrl, school } from '../data/school';
import ButtonLink from './ButtonLink';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__content">
          <SectionHeader
            id="contact-title"
            eyebrow="موقعیت و تماس"
            title={
              <>
                در قلب
                <br />{' '}
                <span className="text-accent">منطقه ۱۴ تهران</span>
              </>
            }
            description="هنرستان شهید حسن طهرانی مقدم در شرق تهران و در محدوده بزرگراه بسیج قرار دارد. برای بازدید حضوری یا دریافت اطلاعات درباره رشته‌ها و پذیرش، می‌توانید از نشانی زیر استفاده کنید."
          />

          <div className="contact-card" data-reveal style={{ '--delay': '80ms' }}>
            <span className="contact-card__icon" aria-hidden="true">
              <Icon name="mapPin" size={24} />
            </span>
            <div>
              <span className="contact-card__label">نشانی هنرستان</span>
              <strong className="contact-card__value">{school.address}</strong>
            </div>
          </div>

          <div className="contact__actions" data-reveal style={{ '--delay': '130ms' }}>
            <ButtonLink href={mapUrl} icon="compass" external>
              مسیریابی روی نقشه
            </ButtonLink>
            <ButtonLink href="#admission" variant="ghost" icon="clipboardCheck">
              اطلاعات پذیرش
            </ButtonLink>
          </div>

          <p className="contact__hint" data-reveal style={{ '--delay': '180ms' }}>
            <Icon name="info" size={18} />
            <span>
              برای ارتباط با هنرستان و دریافت پاسخ پرسش‌ها، می‌توانید به‌صورت حضوری به
              هنرستان مراجعه کنید.
            </span>
          </p>
        </div>

        <div className="location-map" data-reveal style={{ '--delay': '120ms' }} aria-label="موقعیت هنرستان در منطقه ۱۴ تهران">
          <svg
            className="location-map__lines"
            viewBox="0 0 600 470"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M-20 128 C 110 160, 225 86, 378 124 S 552 208, 640 166" />
            <path d="M92 -20 C 128 120, 235 216, 208 500" />
            <path d="M430 -20 C 398 112, 486 222, 436 500" />
            <path d="M-20 322 C 134 282, 286 360, 640 292" />
            <path d="M250 170 L415 205 L370 300 L240 265 Z" />
            <circle cx="328" cy="232" r="78" />
            <circle cx="328" cy="232" r="122" />
          </svg>

          <span className="location-map__label">
            <Icon name="mapPin" size={16} />
            موقعیت هنرستان
          </span>

          <div className="location-map__center">
            <span className="location-map__pin" aria-hidden="true">
              <Icon name="graduation" size={28} />
            </span>
            <strong>منطقه ۱۴ تهران</strong>
            <span>هنرستان شهید حسن طهرانی مقدم</span>
          </div>

          <ul className="location-map__tags" aria-label="نشانه‌های مکانی نزدیک">
            {school.landmarks.map((landmark) => (
              <li className="location-map__tag" key={landmark}>
                <span className="location-map__dot" aria-hidden="true" />
                {landmark}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
