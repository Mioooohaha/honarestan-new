import { fields } from '../data/fields';
import FieldCard from './FieldCard';
import SectionHeader from './SectionHeader';

export default function Fields() {
  return (
    <section className="section fields" id="fields" aria-labelledby="fields-title">
      <div className="fields__pattern" aria-hidden="true" />

      <div className="container">
        <SectionHeader
          id="fields-title"
          eyebrow="رشته‌های تحصیلی"
          theme="on-dark"
          layout="split"
          title={
            <>
              شش مسیر، برای ساختن
              <br />{' '}
              آینده‌ای که <span className="text-accent-light">انتخاب می‌کنی</span>
            </>
          }
          description="هنرستان شهید حسن طهرانی مقدم شش رشته فنی و حرفه‌ای را پیش روی هنرجویان قرار می‌دهد؛ هر رشته دریچه‌ای متفاوت به سوی مهارت، خلاقیت و فرصت‌های تازه است."
        />

        <div className="fields__grid">
          {fields.map((field, index) => (
            <FieldCard key={field.id} field={field} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
