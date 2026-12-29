import SmartImage from './SmartImage';

/**
 * یک قاب از گالری تصاویر.
 * @param {{ item: { id: string, fileName: string, title: string, alt: string, recommendedSize?: string }, index: number }} props
 */
export default function GalleryCard({ item, index }) {
  return (
    <figure
      className="gallery-card"
      data-reveal
      style={{ '--delay': `${Math.min(index, 5) * 65}ms` }}
    >
      <SmartImage
        data={item}
        variant="compact"
        sizes="(max-width: 640px) 92vw, (max-width: 980px) 48vw, 42vw"
      />
    </figure>
  );
}
