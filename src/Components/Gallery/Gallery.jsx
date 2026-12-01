
import { useEffect, useRef, useState } from "react";
import galleryData from "../../Data/galleryData";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isOpen = activeIndex !== null;

  // Lightbox keyboard & scroll management
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current + 1) % galleryData.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + galleryData.length) %
              galleryData.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  const showNext = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % galleryData.length
    );
  };

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + galleryData.length) %
          galleryData.length
    );
  };

  return (
    <>
      <section
        id="gallery"
        aria-labelledby="gallery-title"
        className="w-full overflow-hidden px-4 py-14 xs:px-3 xs:py-12 sm:px-6 sm:py-20 md:px-8 lg:py-24"
      >
        <div className="mx-auto w-full max-w-6xl">

          {/* Header */}
          <header className="mb-8 text-center sm:mb-12">
            <p className="text-white mb-2 font-roboto text-[10px] uppercase tracking-[0.3em] opacity-70 sm:text-xs">
              Our Beautiful Moments
            </p>

            <h2
              id="gallery-title"
              className="font-signate text-4xl leading-tight sm:text-5xl md:text-6xl text-white"
            >
              Our Gallery
            </h2>

            <p className="mx-auto mt-3 max-w-sm px-3 font-serif italic text-[11px] leading-relaxed opacity-75 sm:text-sm text-white">
              Setiap momen bersamamu adalah cerita indah
              yang ingin selalu kuabadikan.
            </p>

            <div className="mx-auto mt-5 h-px w-12 bg-current opacity-40" />
          </header>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 auto-rows-[clamp(110px,18vw,190px)] gap-2 xs:gap-2.5 sm:grid-cols-3 sm:gap-3 md:gap-4 lg:grid-cols-4">

            {galleryData.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Lihat foto ${index + 1}: ${image.alt}`}
                className={`group relative h-full w-full overflow-hidden rounded-sm bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 ${
                  image.featured ? "col-span-2 row-span-2" : ""
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading={index < 2 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />

                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-500 group-hover:bg-black/25">
                  <span className="translate-y-2 text-3xl text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    +
                  </span>
                </span>
              </button>
            ))}

          </div>

          {/* Footer */}
          <p className="mt-7 text-center font-roboto text-[10px] italic tracking-wider opacity-60 sm:mt-9 sm:text-xs text-white">
            A collection of our favorite memories ♡
          </p>

        </div>
      </section>

      {/* Lightbox */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={() => setActiveIndex(null)}
         className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/100 p-4 backdrop-blur-xl backdrop-saturate-150 transition-all duration-500"
        >
          {/* Close */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Tutup gallery"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
          >
            ×
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Foto sebelumnya"
            className="absolute left-2 sm:left-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
          >
            ‹
          </button>

          {/* Preview */}
          <figure
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[85dvh] max-w-full flex-col items-center gap-3"
          >
            <img
              src={galleryData[activeIndex].src}
              alt={galleryData[activeIndex].alt}
              decoding="async"
              className="max-h-[75dvh] max-w-full rounded-sm object-contain shadow-2xl"
            />

            <figcaption className="text-center font-roboto text-xs text-white/80">
              {activeIndex + 1} / {galleryData.length}
            </figcaption>
          </figure>

          {/* Next */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Foto berikutnya"
            className="absolute right-2 sm:right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
