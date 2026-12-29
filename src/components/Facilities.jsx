import { imageSlots } from '../data/imageSlots';
import { getImageUrl } from '../lib/images';
import Icon from './Icon';
import SectionHeader from './SectionHeader';
import SmartImage from './SmartImage';

const workshopSlots = ['workshopMain', 'workshopPractice', 'workshopTeam'];
const hasWorkshopPhotos = workshopSlots.some((slot) =>
  Boolean(getImageUrl(imageSlots[slot].fileName)),
);

const learningValues = [
  {
    icon: 'target',
    title: 'یادگیری با انجام دادن',
    text: 'تبدیل مفاهیم کتاب به تجربه عملی؛ جایی که پرسش‌ها با تمرین و ساخت پاسخ داده می‌شوند.',
  },
  {
    icon: 'shieldCheck',
    title: 'دقت، نظم و ایمنی',
    text: 'پرورش توجه به جزئیات و رعایت اصول ایمنی به‌عنوان بخشی جدایی‌ناپذیر از کار حرفه‌ای.',
  },
  {
    icon: 'users',
    title: 'کار تیمی و مسئولیت',
    text: 'تجربه همکاری، تقسیم وظایف و پذیرش مسئولیت در پروژه‌ها و فعالیت‌های گروهی.',
  },
];

export default function Facilities() {
  return (
    <section className="section facilities" id="facilities" aria-labelledby="facilities-title">
      <div className="container facilities__grid">
        <div className="facilities__content">
          <SectionHeader
            id="facilities-title"
            eyebrow="کارگاه‌ها و امکانات"
            title={
              <>
                مهارت، در دل تجربه
                <br />{' '}
                <span className="text-accent">ساخته می‌شود.</span>
              </>
            }
            description="در آموزش فنی و حرفه‌ای، کارگاه‌ها قلب یادگیری‌اند؛ فضاهایی که مفاهیم نظری در آن‌ها به تمرین، ساخت و تجربه تبدیل می‌شوند. در این بخش، نگاهی به محیط یادگیری عملی هنرجویان داریم."
          />

          <ul className="feature-list">
            {learningValues.map((item, index) => (
              <li
                className="feature-item"
                key={item.title}
                data-reveal
                style={{ '--delay': `${index * 80}ms` }}
              >
                <span className="feature-item__icon" aria-hidden="true">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="facilities__visual" data-reveal style={{ '--delay': '100ms' }}>
          <div className="collage">
            <div className="collage__item collage__item--main">
              <SmartImage slot="workshopMain" sizes="(max-width: 980px) 92vw, 48vw" />
            </div>
            <div className="collage__item collage__item--small">
              <SmartImage slot="workshopPractice" variant="compact" sizes="(max-width: 980px) 45vw, 24vw" />
            </div>
            <div className="collage__item collage__item--small">
              <SmartImage slot="workshopTeam" variant="compact" sizes="(max-width: 980px) 45vw, 24vw" />
            </div>
          </div>

          {!hasWorkshopPhotos ? (
            <p className="facilities__note">
              <Icon name="info" size={17} />
              <span>
                قاب‌های بالا آماده جایگزینی با تصاویر واقعی کارگاه‌ها و فعالیت‌های عملی
                هنرجویان هستند.
              </span>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
