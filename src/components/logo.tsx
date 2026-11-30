import Image from "next/image";

export type LogoAsset = {
  src: string;
  /** Variant with cream lettering, for dark backgrounds. */
  darkSrc?: string;
  width: number;
  height: number;
};

/**
 * Renders a logo, swapping to a dark-mode variant where the artwork needs one.
 *
 * Both files are in the markup and CSS picks one, because the theme can be set
 * by the OS *or* by the manual toggle — a <picture> media query would only
 * catch the first.
 */
export function Logo({
  asset,
  alt,
  className = "",
  priority,
  sizes,
}: {
  asset: LogoAsset;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const common = {
    width: asset.width,
    height: asset.height,
    priority,
    sizes,
  };

  if (!asset.darkSrc) {
    return <Image src={asset.src} alt={alt} className={className} {...common} />;
  }

  return (
    <>
      <Image
        src={asset.src}
        alt={alt}
        className={`logo-for-light ${className}`}
        {...common}
      />
      {/* Decorative duplicate — the visible one above already carries the name. */}
      <Image
        src={asset.darkSrc}
        alt=""
        aria-hidden="true"
        className={`logo-for-dark ${className}`}
        {...common}
      />
    </>
  );
}
