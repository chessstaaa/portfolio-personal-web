"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt?: string;
  shape?: string;
  className?: string;
  priority?: boolean;
};

export default function Photo({
  src,
  alt = "Darrell Chesta Adabi",
  shape = "aspect-[4/5] rounded-2xl border border-border-strong",
  className = "",
  priority = false,
}: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const base = `w-full ${shape} ${className}`;
  return failedSrc === src ? (
    <div role="img" aria-label={`${alt} (placeholder)`} className={`${base} grid place-items-center border-dashed bg-surface text-sm text-muted`}>
      <span aria-hidden className="text-5xl font-semibold tracking-tight">DCA</span>
    </div>
  ) : (
    <Image
      src={`/${src}`}
      alt={alt}
      width={720}
      height={900}
      priority={priority}
      onError={() => setFailedSrc(src)}
      className={`${base} object-cover`}
    />
  );
}
