import { hospitalPhotos } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';

/** Real hospital photo in the site's rounded frame, captioned below. Opens larger when `onOpen` is given. */
export function PhotoCard({ id, onOpen, fill = false }) {
  const { lang, t } = useLanguage();
  const photo = hospitalPhotos[id];

  const frame = (
    <span
      className={`block overflow-hidden rounded-[1.75rem] border border-[#E3EAE5] bg-[#F5F9F6] ${
        fill ? 'aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1' : 'aspect-[4/3]'
      }`}
    >
      <img
        src={asset(photo.src)}
        alt={photo.alt}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-500 ${
          onOpen ? 'group-hover:scale-[1.03]' : ''
        }`}
      />
    </span>
  );

  return (
    <figure className="flex h-full flex-col">
      {onOpen ? (
        <button
          type="button"
          onClick={() => onOpen(id)}
          aria-label={`${lang === 'en' ? 'Enlarge photo' : 'મોટો ફોટો જુઓ'}: ${t(photo.title)}`}
          className={`group block w-full cursor-pointer rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#184A20] ${
            fill ? 'lg:flex lg:min-h-0 lg:flex-1 lg:flex-col' : ''
          }`}
        >
          {frame}
        </button>
      ) : (
        frame
      )}
      <figcaption className="mt-3 px-1 text-sm font-semibold text-[#142018]">
        {t(photo.title)}
        {photo.note && (
          <span className="mt-0.5 block text-xs font-normal text-[#526158]">{t(photo.note)}</span>
        )}
      </figcaption>
    </figure>
  );
}
