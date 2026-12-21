import { useState } from 'react';
import { CategoryIllustration } from './CategoryIllustration';

interface DishPhotoBannerProps {
  src: string;
  alt: string;
  caption: string;
  categoryId: string;
}

export function DishPhotoBanner({
  src,
  alt,
  caption,
  categoryId,
}: DishPhotoBannerProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="mb-4 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-sm">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F4F1EA]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F4F1EA] via-[#EFEAE0] to-[#E5DEC9] px-4 text-center">
            <CategoryIllustration categoryId={categoryId} className="h-12 w-12" />
            <span className="font-display text-sm font-semibold text-[#1B4332]">
              {caption}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
        />
        <figcaption className="absolute bottom-2.5 left-3.5 right-3.5 text-xs font-medium tracking-wide text-white/95 sm:text-sm">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}
