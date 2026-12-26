import {useEffect, useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/salonData.ts';
import type {GalleryItem} from '../data/salonData.ts';
import {ResilientImage} from './ResilientImage.tsx';

interface GallerySectionProps {
  onBookService: (serviceId: string) => void;
}

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Interior',
  'Hair & Color',
  'Bridal',
  'Skin & Spa',
  'Nails',
];

export function GallerySection({onBookService}: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<
    'All' | GalleryItem['category']
  >('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="border-t border-[#E2D8C9] bg-[#F4EEE4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#7A5C36] uppercase">
              <span className="h-px w-8 bg-[#B89566]" aria-hidden="true" />
              <span>Studio &amp; Work Portfolio</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#1C1815] sm:text-5xl [text-wrap:balance]">
              Spaces &amp; Signature Finishes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C534A]">
              Step inside our sunlit styling floor, private facial suites, and
              heritage bridal lounge. Select any frame for details.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#DFD5C5] bg-white/80 p-1.5 backdrop-blur-sm"
            role="tablist"
            aria-label="Filter gallery"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7A5C36] ${
                    isSelected
                      ? 'bg-[#1B1714] text-[#FAF7F2] shadow-sm'
                      : 'text-[#5C534A] hover:bg-[#F2ECE2] hover:text-[#1C1815]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric bento layout with matted luxury framing */}
        <div
          className={`mt-12 grid gap-6 ${
            activeFilter === 'All'
              ? 'grid-cols-1 md:grid-cols-3'
              : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group luxury-card-shadow luxury-card-shadow-hover relative overflow-hidden rounded-xl border border-[#E2D8C9] bg-white p-2 text-left transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C36] ${
                activeFilter === 'All' ? item.spanClass : ''
              }`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-lg bg-[#EAE2D6] ${
                  activeFilter === 'All'
                    ? item.id === 'gal-bridal'
                      ? 'aspect-[4/5] md:h-full md:aspect-auto'
                      : item.aspectClass
                    : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100D]/80 via-[#14100D]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#FAF7F2]">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#D8BE96] uppercase">
                      {item.category}
                    </p>
                    <p className="mt-0.5 font-display text-2xl font-medium tracking-tight">
                      {item.title}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    View
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/85 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-[#FAF9F7] shadow-2xl md:grid md:grid-cols-[1.35fr_0.85fr]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full bg-[#1C1917] md:aspect-auto md:min-h-[460px]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                loading="eager"
                className="h-full w-full object-cover"
              />
              {visibleItems.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1C1917] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1C1917] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-medium text-[#6B4F35]">
                    {activeItem.category}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close photograph viewer"
                    className="-mr-2 -mt-2 flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-[#F1EFEA] hover:text-[#1C1917]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <h3 className="mt-2 font-display text-3xl font-medium text-[#1C1917]">
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  {activeItem.caption}
                </p>
                <p className="mt-4 text-xs text-[#57534E] tabular-nums">
                  {lightboxIndex + 1} / {visibleItems.length}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E4DFD6] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const serviceId = activeItem.relatedServiceId;
                    setLightboxIndex(null);
                    onBookService(serviceId);
                  }}
                  className="h-11 w-full whitespace-nowrap rounded-lg bg-[#171513] px-5 text-sm font-medium text-[#FAF9F7] transition-colors hover:bg-[#312B27]"
                >
                  Book This Look
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
