import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

interface SiteImageProps {
  filename: string;
  alt: string;
  aspectClass: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
}

export function SiteImage({
  filename,
  alt,
  aspectClass,
  sizes = "100vw",
  priority = false,
  className = "",
  objectPosition = "object-center",
}: SiteImageProps) {
  const filePath = path.join(process.cwd(), "public", "images", filename);
  const exists = fs.existsSync(filePath);

  if (exists) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#F6F1E8] ${aspectClass} ${className}`}
      >
        <Image
          src={`/images/${filename}`}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${objectPosition}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex w-full items-center justify-center overflow-hidden border border-[#0B0B0B]/15 bg-[#F6F1E8] ${aspectClass} ${className}`}
    >
      <span className="px-3 py-1 text-xs font-medium tracking-wide text-[#0B0B0B]">
        {filename}
      </span>
    </div>
  );
}
