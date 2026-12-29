import Icon from './Icon';
import SectionHeader from './SectionHeader';

const pillars = [
  {
    number: '۰۱',
    title: 'دانش',
    text: 'شکل‌گیری پایه‌های نظری و درک درست از مفاهیم تخصصی.',
  },
  {
    number: '۰۲',
    title: 'مهارت',
    text: 'پرورش توانایی انجام کار، حل مسئله و یادگیری از تجربه.',
  },
  {
    number: '۰۳',
    title: 'نگرش',
    text: 'تقویت مسئولیت‌پذیری، کار تیمی و اخلاق حرفه‌ای.',
  },
];

const highlights = [
  'یادگیری مبتنی بر تجربه',
  'پرورش تفکر حل مسئله',
  'اخلاق حرفه‌ای و کار تیمی',
];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy">
          <SectionHeader
            id="about-title"
            eyebrow="درباره هنرستان"
            title={
              <>
                جایی که دانستن،
                <br />{' '}
                به <span className="text-accent">توانستن</span> تبدیل می‌شود.
              </>
            }
            description="هنرستان فنی و حرفه‌ای هیئت امنایی شهید حسن طهرانی مقدم با هدف پرورش هنرجویانی توانمند، خلاق و مسئولیت‌پذیر فعالیت می‌کند؛ نسلی که دانش نظری را در کنار تجربه عملی می‌آموزد و برای ورود مسئولانه به دنیای حرفه و کار آماده می‌شود."
          />

          <p className="about__text" data-reveal style={{ '--delay': '80ms' }}>
            در آموزش فنی و حرفه‌ای، تنها انتقال یک مهارت مطرح نیست؛ ساختن نگرش
            حرفه‌ای، تقویت تفکر فنی و پرورش روحیه همکاری نیز بخشی از این مسیر است.
            هنرجو یاد می‌گیرد سؤال درست بپرسد، مسئله را بشناسد و برای آن راه‌حل بسازد.
          </p>

          <ul className="about__chips" data-reveal style={{ '--delay': '140ms' }}>
            {highlights.map((item) => (
              <li key={item}>
                <Icon name="check" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="about-panel" aria-label="سه پایه رویکرد آموزشی" data-reveal style={{ '--delay': '120ms' }}>
          <span className="about-panel__kicker">رویکرد آموزشی</span>
          <h3 className="about-panel__title">سه پایه برای یک آینده حرفه‌ای</h3>

          <ul className="about-panel__list">
            {pillars.map((pillar) => (
              <li className="about-panel__item" key={pillar.number}>
                <span className="about-panel__num" aria-hidden="true">
                  {pillar.number}
                </span>
                <span className="about-panel__item-text">
                  <strong>{pillar.title}</strong>
                  <span>{pillar.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <p className="about-panel__foot">
            <Icon name="spark" size={17} />
            <span>یادگیری برای زندگی، مهارت برای آینده</span>
          </p>
        </aside>
      </div>
    </section>
  );
}
