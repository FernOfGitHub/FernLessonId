import { useState, useEffect, useMemo, createContext, useContext, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { smallCopy } from '../data/smallPhotos';
import { onPageChange } from '../pages';

/** preview is the picture already on the page, shown until src has loaded. */
type LightboxImage = { src: string; alt: string; preview: string };

type LightboxContextValue = {
  open: (src: string, alt: string, preview: string) => void;
  close: () => void;
};

type ClickableImgProps = {
  src: string;
  alt: string;
  className?: string;
  /** Larger picture to show when enlarged; defaults to src. */
  fullSizeSrc?: string;
};

/**
 * Click-to-enlarge image lightbox used throughout the app.
 * Extracted from src/FernIdentifier.tsx.
 */
export const ImageLightboxContext = createContext<LightboxContextValue | null>(null);

export function ImageLightboxProvider({ children }: { children: ReactNode }) {
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  // Browser Back can change the page while a picture is open; do not leave it covering the new page.
  useEffect(() => onPageChange(() => setLightboxImage(null)), []);
  useEffect(() => {
    if (!lightboxImage || lightboxImage.preview === lightboxImage.src) return;
    const full = new Image();
    full.onload = () => setLightboxImage({ ...lightboxImage, preview: lightboxImage.src });
    full.src = lightboxImage.src;
    return () => {
      full.onload = null;
    };
  }, [lightboxImage]);
  const value = useMemo<LightboxContextValue>(() => ({
    open: (src, alt, preview) => setLightboxImage({ src, alt, preview }),
    close: () => setLightboxImage(null),
  }), []);
  return (
    <ImageLightboxContext.Provider value={value}>
      {children}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxImage(null)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Escape' && setLightboxImage(null)}
          aria-label="Close image"
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <img
            src={lightboxImage.preview}
            alt={lightboxImage.alt}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </ImageLightboxContext.Provider>
  );
}

export function ClickableImg({ src, alt, className = '', fullSizeSrc }: ClickableImgProps) {
  const ctx = useContext(ImageLightboxContext);
  const shownSrc = smallCopy(src);
  const enlarge = () => ctx?.open(fullSizeSrc ?? src, alt, shownSrc);
  if (!ctx) return <img src={shownSrc} alt={alt} className={className} />;
  return (
    <img
      src={shownSrc}
      alt={alt}
      className={`${className} cursor-pointer hover:opacity-90 transition`}
      onClick={enlarge}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && enlarge()}
    />
  );
}
