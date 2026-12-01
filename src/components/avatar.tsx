import Image from "next/image";
import { initialsFor, photoFor } from "@/lib/photos";

/**
 * A person's headshot, or their initials when no photo has been added yet.
 * Server component: the photo lookup reads the filesystem at build time.
 */
export function Avatar({
  name,
  size = 72,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const src = photoFor(name);

  if (src) {
    return (
      <Image
        src={src}
        alt={`${name}, PG1 Restaurants`}
        width={size * 2}
        height={size * 2}
        quality={90}
        className={`rounded-full object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.34),
        backgroundColor: "var(--bg-sunk)",
        color: "var(--accent)",
        border: "1px solid var(--line)",
      }}
    >
      {initialsFor(name)}
    </span>
  );
}
