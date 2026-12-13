import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "color" | "white" | "icon";
  className?: string;
  priority?: boolean;
}

export function BrandLogo({
  variant = "color",
  className,
  priority = false,
}: BrandLogoProps) {
  if (variant === "icon") {
    return (
      <Image
        src="/images/logo-jb-icon.png"
        alt="Monogram JB Toko Jaya Berkah"
        width={512}
        height={512}
        priority={priority}
        className={cn("h-9 w-9 object-contain select-none", className)}
      />
    );
  }

  const src =
    variant === "white"
      ? "/images/logo-jb-white.png"
      : "/images/logo-jb-color.png";

  return (
    <Image
      src={src}
      alt="Toko Jaya Berkah — Agen & Distributor Gas LPG"
      width={880}
      height={304}
      priority={priority}
      className={cn("h-[34px] sm:h-[40px] w-auto select-none", className)}
    />
  );
}
