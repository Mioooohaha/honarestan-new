import { galleryItems } from '../data/gallery';
import { getImageUrl } from '../lib/images';
import GalleryCard from './GalleryCard';
import Icon from './Icon';
import SectionHeader from './SectionHeader';

const hasGalleryPhotos = galleryItems.some((item) => Boolean(getImageUrl(item.fileName)));

export default function Gallery() {
  return (
    <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeader
          id="gallery-title"
          eyebrow="گالری تصاویر"
          layout="split"
          title={
            <>
              نگاهی به زندگی
              <br />{' '}
              در <span className="text-accent">هنرستان</span>
            </>
          }
          description={
            hasGalleryPhotos
              ? 'نگاهی به فضاها، کارگاه‌ها و لحظه‌های یادگیری در هنرستان؛ هر قاب بخشی از زندگی مدرسه را روایت می‌کند.'
              : 'این گالری برای نمایش تصاویر واقعی هنرستان، کارگاه‌ها، کلاس‌های درس و فعالیت‌های هنرجویان آماده شده است. هر قاب با نام فایل مشخص، آماده جایگزینی با عکس‌های واقعی است.'
          }
        />

        <div className="gallery__grid">
          {galleryItems.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {!hasGalleryPhotos ? (
          <p className="gallery__note" data-reveal>
            <Icon name="camera" size={18} />
            <span>
              تصاویر واقعی هنرستان پس از آماده‌سازی، در همین قاب‌ها و بدون تغییر در
              چیدمان صفحه نمایش داده می‌شوند.
            </span>
          </p>
        ) : null}
      </div>
    </section>
  );
}
