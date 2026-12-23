import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { hospitalPhotos } from '../../data.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { asset } from '../utils/asset.js';
import { PhotoCard } from './PhotoCard.jsx';
import { StaggerGroup, StaggerItem } from './Reveal.jsx';

const CONTROL =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE6DF] bg-white text-[#184A20] transition-colors hover:bg-[#F4F8F5] cursor-pointer';

/** Photo grid with a lead image; every photo opens in a native dialog. */
export function PhotoGallery({ ids }) {
  const { lang, t } = useLanguage();
  const dialogRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const active = activeId ? hospitalPhotos[activeId] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!activeId) return undefined;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeId]);

  const step = (offset) =>
    setActiveId((id) => ids[(ids.indexOf(id) + offset + ids.length) % ids.length]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };

  return (
    <>
      <StaggerGroup className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4">
        {ids.map((id, idx) => (
          <StaggerItem key={id} className={idx === 0 ? 'col-span-2 lg:row-span-2' : ''}>
            <PhotoCard id={id} fill={idx === 0} onOpen={setActiveId} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      <dialog
        ref={dialogRef}
        aria-label={active ? t(active.title) : undefined}
        onClose={() => setActiveId(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={handleKeyDown}
        className="m-auto w-[min(92vw,calc((100dvh-9rem)*4/3))] max-w-5xl overflow-hidden rounded-[1.75rem] bg-white p-0 backdrop:bg-[#142018]/70"
      >
        {active && (
          <>
            <img
              src={asset(active.src)}
              alt={active.alt}
              className="aspect-[4/3] w-full bg-[#F5F9F6] object-cover"
            />
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="text-sm font-semibold text-[#142018]" aria-live="polite">
                {t(active.title)}
              </p>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  className={CONTROL}
                  onClick={() => step(-1)}
                  aria-label={lang === 'en' ? 'Previous photo' : 'અગાઉનો ફોટો'}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className={CONTROL}
                  onClick={() => step(1)}
                  aria-label={lang === 'en' ? 'Next photo' : 'આગળનો ફોટો'}
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className={CONTROL}
                  onClick={() => dialogRef.current.close()}
                  aria-label={lang === 'en' ? 'Close' : 'બંધ કરો'}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
