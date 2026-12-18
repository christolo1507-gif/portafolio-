"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Icons";
import { GalleryImage } from "@/types";

interface ProjectGalleryProps {
  images: GalleryImage[];
  title: string;
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);
  const hasMultiple = images.length > 1;

  const goTo = (index: number) => {
    const nextIndex = (index + images.length) % images.length;
    setCurrentIndex(nextIndex);
  };

  const goPrev = () => goTo(currentIndex - 1);
  const goNext = () => goTo(currentIndex + 1);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isFullscreen) return;
      if (event.key === "ArrowLeft" && images.length > 1) {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight" && images.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
      if (event.key === "Escape") setIsFullscreen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen, images.length]);

  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFullscreen]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = event.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 50) {
      if (touchDeltaX.current > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  if (images.length === 0) return null;

  return (
    <>
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              {hasMultiple ? "Galería" : "Vista previa"}
            </h2>
            <p className="mt-1 text-sm text-[var(--color-fg-muted)]">
              {hasMultiple ? `${currentIndex + 1} / ${images.length} — ` : ""}
              {images[currentIndex].alt}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="btn btn-outline px-3 py-2 text-sm"
          >
            Ver a pantalla completa
          </button>
        </div>

        <div
          ref={containerRef}
          className="relative mt-5 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] shadow-sm"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="group relative block aspect-[16/10] w-full cursor-zoom-in text-left focus-visible:outline-none sm:aspect-[16/9]"
            aria-label={`Ampliar imagen a pantalla completa: ${images[currentIndex].alt}`}
          >
            {images.map((image, index) => (
              <figure
                key={image.src}
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden={index !== currentIndex}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 56rem"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </figure>
            ))}
            <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 sm:right-4 sm:bottom-4">
              Clic para ampliar
            </span>
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/90 p-2 text-[var(--color-fg)] shadow-lg backdrop-blur transition-all hover:-translate-x-0.5 hover:bg-[var(--color-surface)] sm:left-4"
                aria-label="Imagen anterior"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/90 p-2 text-[var(--color-fg)] shadow-lg backdrop-blur transition-all hover:translate-x-0.5 hover:bg-[var(--color-surface)] sm:right-4"
                aria-label="Imagen siguiente"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>

              <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/90 px-3 py-1.5 backdrop-blur sm:bottom-4">
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => goTo(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-6 bg-[var(--color-brand)]"
                        : "w-2 bg-[var(--color-fg-subtle)]/60 hover:bg-[var(--color-fg-muted)]"
                    }`}
                    aria-label={`Ir a la imagen ${index + 1}: ${image.alt}`}
                    aria-current={index === currentIndex ? "true" : undefined}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => goTo(index)}
                className={`relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border transition-all ${
                  index === currentIndex
                    ? "border-[var(--color-brand)] ring-2 ring-[var(--color-brand)]/30"
                    : "border-[var(--color-border)] hover:border-[var(--color-brand)]/60"
                }`}
                aria-label={`Miniatura ${index + 1}`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="128px"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      {isFullscreen && (
        <div
          className="fixed inset-0 z-[200] flex flex-col bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Vista a pantalla completa de ${title}`}
          onClick={() => setIsFullscreen(false)}
        >
          <div
            className="flex items-center justify-between gap-3 px-4 py-3 text-white sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-sm font-medium">{title}</p>
              {hasMultiple && (
                <p className="text-xs text-white/70">
                  {currentIndex + 1} / {images.length}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
              aria-label="Cerrar vista a pantalla completa"
            >
              <CloseIcon className="h-4 w-4" />
              <span>Cerrar</span>
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-14 py-3 sm:px-20 sm:py-4"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-full w-full max-w-6xl">
              {images.map((image, index) => (
                <figure
                  key={image.src}
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    index === currentIndex
                      ? "pointer-events-auto opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                  aria-hidden={index !== currentIndex}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading={index === currentIndex ? "eager" : "lazy"}
                    sizes="100vw"
                    className="object-contain"
                  />
                </figure>
              ))}
            </div>

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-white/15 p-3 text-white shadow-lg backdrop-blur transition-all hover:bg-white/25 sm:left-5"
                  aria-label="Imagen anterior"
                >
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-white/15 p-3 text-white shadow-lg backdrop-blur transition-all hover:bg-white/25 sm:right-5"
                  aria-label="Imagen siguiente"
                >
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          <div
            className="px-4 py-3 text-center text-sm text-white/80 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            {images[currentIndex].alt}
          </div>
        </div>
      )}
    </>
  );
}
