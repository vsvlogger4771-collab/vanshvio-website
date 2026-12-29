const LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-27_at_7.39.18_PM_f71a380e.jpeg`;

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  className?: string;
}

/**
 * Displays the exact uploaded Vanshvio logo without cropping, recoloring,
 * distorting, or recreating any part of the artwork.
 */
export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  if (variant === 'footer') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-xl bg-white p-2 shadow-sm ${className}`}
      >
        <img
          src={LOGO_SRC}
          alt="Vanshvio — Digital Marketing & Digital Solutions"
          className="h-24 w-24 object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt="Vanshvio — Digital Marketing & Digital Solutions"
      className={`h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-16 lg:w-16 ${className}`}
      decoding="async"
    />
  );
}
