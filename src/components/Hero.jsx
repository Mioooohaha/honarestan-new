import { school } from '../data/school';
import ButtonLink from './ButtonLink';
import Icon from './Icon';
import SmartImage from './SmartImage';

const facts = [
  {
    icon: 'graduation',
    title: '۶ رشته تحصیلی',
    text: 'از مکانیک تا ساختمان',
  },
  {
    icon: 'bookOpen',
    title: 'آموزش تلفیقی',
    text: 'پیوند دانش نظری و مهارت عملی',
  },
  {
    icon: 'mapPin',
    title: 'منطقه ۱۴ تهران',
    text: 'بزرگراه بسیج، ابتدای بلوار هجرت',
  },
];

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container">
        <div className="hero__inner">
          <div className="hero__content">
            <span className="hero__badge">
              <Icon name="spark" size={15} />
              <span>هنرستان فنی و حرفه‌ای هیئت امنایی</span>
            </span>

            <h1 className="hero__title" id="hero-title">
              آینده را با
              <br />{' '}
              <em>مهارت</em> می‌سازیم.
            </h1>

            <p className="hero__lead">
              {school.shortName} در تهران، با ارائه شش رشته فنی و حرفه‌ای، بر آموزش
              تلفیقی دانش و مهارت و پرورش هنرجویانی توانمند، خلاق و مسئولیت‌پذیر برای
              آینده تمرکز دارد.
            </p>

            <div className="hero__actions">
              <ButtonLink href="#fields" icon="arrowLeft">
                آشنایی با رشته‌های تحصیلی
              </ButtonLink>
              <ButtonLink href="#admission" variant="ghost" icon="clipboardCheck">
                اطلاعات پذیرش و ثبت‌نام
              </ButtonLink>
            </div>

            <p className="hero__meta">
              <Icon name="mapPin" size={18} />
              <span>{school.address}</span>
            </p>
          </div>

          <div className="hero__visual">
            <div className="hero__frame">
              <div className="hero__media">
                <SmartImage slot="hero" priority />
              </div>
            </div>

            <div className="hero__float hero__float--fields">
              <span className="hero__float-icon" aria-hidden="true">
                <Icon name="layers" size={20} />
              </span>
              <span className="hero__float-text">
                <strong>۶ رشته فنی و حرفه‌ای</strong>
                <small>از مکانیک تا ساختمان</small>
              </span>
            </div>

            <div className="hero__float hero__float--type">
              <span className="hero__float-icon" aria-hidden="true">
                <Icon name="shieldCheck" size={20} />
              </span>
              <span className="hero__float-text">
                <strong>هنرستان هیئت امنایی</strong>
                <small>فنی و حرفه‌ای</small>
              </span>
            </div>
          </div>
        </div>

        <ul className="hero__facts" aria-label="نگاه کلی به هنرستان">
          {facts.map((fact) => (
            <li className="hero__fact" key={fact.title}>
              <span className="hero__fact-icon" aria-hidden="true">
                <Icon name={fact.icon} size={22} />
              </span>
              <span className="hero__fact-text">
                <strong>{fact.title}</strong>
                <span>{fact.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
