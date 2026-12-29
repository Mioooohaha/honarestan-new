import { toPersianDigits } from '../lib/format';
import Icon from './Icon';
import SmartImage from './SmartImage';

/**
 * کارت معرفی یک رشته تحصیلی.
 * @param {{ field: { id: string, name: string, icon: string, imageSlot: string, summary: string }, index: number }} props
 */
export default function FieldCard({ field, index }) {
  return (
    <div className="field-card-wrap" data-reveal style={{ '--delay': `${(index % 3) * 80}ms` }}>
      <article className="field-card">
        <div className="field-card__media">
          <SmartImage
            slot={field.imageSlot}
            variant="compact"
            sizes="(max-width: 640px) 92vw, (max-width: 980px) 46vw, 30vw"
          />
          <span className="field-card__icon" aria-hidden="true">
            <Icon name={field.icon} size={24} />
          </span>
        </div>

        <div className="field-card__body">
          <span className="field-card__index">رشته {toPersianDigits(`0${index + 1}`)}</span>
          <h3 className="field-card__title">{field.name}</h3>
          <p className="field-card__desc">{field.summary}</p>
        </div>
      </article>
    </div>
  );
}
