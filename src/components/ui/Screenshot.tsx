import { useState } from 'react';
import type { ReactNode } from 'react';
import { Lightbox } from './Lightbox';
import styles from './Screenshot.module.css';

export type ScreenshotVariant = 'mobile' | 'desktop';

const PLACEHOLDER_SIZES: Record<
  ScreenshotVariant,
  { width: number | string; height: number; radius: number; maxWidth?: number }
> = {
  mobile: { width: 250, height: 512, radius: 30 },
  desktop: { width: '100%', maxWidth: 720, height: 400, radius: 12 },
};

const IMAGE_MAX_WIDTH: Record<ScreenshotVariant, number> = {
  mobile: 480,
  desktop: 720,
};

interface ScreenshotProps {
  src?: string;
  alt?: string;
  variant?: ScreenshotVariant;
  placeholder?: string;
  maxWidth?: number;
}

export function Screenshot({ src, alt, variant = 'mobile', placeholder, maxWidth }: ScreenshotProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!src) {
    const size = PLACEHOLDER_SIZES[variant];
    return (
      <div
        className={styles.placeholder}
        style={{
          width: size.width,
          height: size.height,
          maxWidth: size.maxWidth,
          borderRadius: size.radius,
        }}
      >
        <span>{placeholder ?? 'Captura pendiente'}</span>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen(true)}
        aria-label={alt ? `Ampliar imagen: ${alt}` : 'Ampliar imagen'}
      >
        <img
          className={styles.image}
          style={{ maxWidth: maxWidth ?? IMAGE_MAX_WIDTH[variant] ?? IMAGE_MAX_WIDTH.mobile }}
          src={src}
          alt={alt}
        />
      </button>
      {isOpen && <Lightbox src={src} alt={alt} onClose={() => setIsOpen(false)} />}
    </>
  );
}

interface ScreenshotGroupProps {
  children: ReactNode;
  caption?: string;
}

export function ScreenshotRow({ children, caption }: ScreenshotGroupProps) {
  return (
    <figure className={styles.row}>
      {children}
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}

export function ScreenshotStack({ children, caption }: ScreenshotGroupProps) {
  return (
    <figure className={styles.stack}>
      {children}
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
