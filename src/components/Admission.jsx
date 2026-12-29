import { mapUrl } from '../data/school';
import ButtonLink from './ButtonLink';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

const summaryItems = [
  'شش رشته فنی و حرفه‌ای برای انتخاب',
  'آموزش تلفیقی دانش و مهارت',
  'اطلاعات ثبت‌نام از طریق هنرستان',
];

export default function Admission() {
  return (
    <section className="section admission" id="admission" aria-labelledby="admission-title">
      <div className="admission__pattern" aria-hidden="true" />

      <div className="container admission__grid">
        <div className="admission__copy">
          <SectionHeader
            id="admission-title"
            eyebrow="پذیرش و ثبت‌نام"
            theme="on-dark"
            title={
              <>
                مسیر حرفه‌ای تو،
                <br />{' '}
                از <span className="text-accent-light">انتخاب درست</span> شروع می‌شود.
              </>
            }
          />

          <p className="admission__lead" data-reveal>
            اگر به ساختن، برنامه‌نویسی، مدارها، ماشین‌ها یا برق علاقه داری، شش رشته فنی
            و حرفه‌ای هنرستان شهید حسن طهرانی مقدم مسیرهای متفاوتی را پیش روی تو قرار
            می‌دهد. برای آشنایی بیشتر با رشته‌ها و انتخاب مسیر مناسب، همین حالا نگاهی
            به بخش رشته‌های تحصیلی بینداز.
          </p>

          <div className="admission__actions" data-reveal style={{ '--delay': '80ms' }}>
            <ButtonLink href="#fields" variant="white" icon="arrowLeft">
              مشاهده رشته‌های تحصیلی
            </ButtonLink>
            <ButtonLink href={mapUrl} variant="ghost-light" icon="compass" external>
              مسیریابی تا هنرستان
            </ButtonLink>
          </div>

          <p className="admission__note" data-reveal style={{ '--delay': '140ms' }}>
            <Icon name="info" size={18} />
            <span>
              زمان‌بندی، شرایط و مراحل ثبت‌نام از طریق خود هنرستان اعلام می‌شود؛ برای
              دریافت اطلاعات دقیق به هنرستان مراجعه حضوری داشته باشید.
            </span>
          </p>
        </div>

        <aside className="admission-card" aria-label="راهنمای پذیرش" data-reveal style={{ '--delay': '120ms' }}>
          <div className="admission-card__head">
            <span className="admission-card__icon" aria-hidden="true">
              <Icon name="graduation" size={24} />
            </span>
            <div>
              <span className="admission-card__kicker">هنرستان شهید حسن طهرانی مقدم</span>
              <strong>راهنمای پذیرش</strong>
            </div>
          </div>

          <div className="admission-card__stat">
            <b>۰۶</b>
            <span>رشته فنی و حرفه‌ای</span>
          </div>

          <ul className="admission-card__list">
            {summaryItems.map((item) => (
              <li key={item}>
                <Icon name="check" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="admission-card__hint">
            برای اطلاع از جزئیات ثبت‌نام، به‌صورت حضوری به هنرستان مراجعه کنید.
          </p>
        </aside>
      </div>
    </section>
  );
}
