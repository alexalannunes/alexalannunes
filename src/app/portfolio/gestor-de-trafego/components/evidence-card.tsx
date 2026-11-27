"use client";

import Image from "next/image";
import { useRef } from "react";
import { Maximize2, X } from "lucide-react";

type EvidenceImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type EvidenceCardProps = {
  index: string;
  title: string;
  caption: string;
  image: EvidenceImage;
};

export function EvidenceCard({
  index,
  title,
  caption,
  image,
}: EvidenceCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <figure className="rounded-2xl border border-[#e5e5e7] bg-white p-4 sm:p-5">
      <h5 className="font-display text-base font-semibold text-[#1d1d1f]">
        Evidência {index} — {title}
      </h5>

      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Ampliar evidência: ${title}`}
        className="group relative mt-4 block w-full overflow-hidden rounded-xl border border-[#e5e5e7] bg-[#fbfbfc] transition-colors hover:border-[#0066cc]"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 768px) 100vw, 560px"
          className="h-auto w-full"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-[#1d1d1f] shadow-sm">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          Ampliar
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-label={`Evidência ampliada: ${title}`}
        className="m-auto w-full max-w-5xl rounded-2xl border border-[#d2d2d7] bg-white p-4 shadow-2xl backdrop:bg-black/60 sm:p-6"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Fechar imagem ampliada"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d2d2d7] text-[#1d1d1f] transition-colors hover:border-[#0066cc] hover:text-[#0066cc]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 768px) 100vw, 1200px"
          className="mx-auto mt-3 h-auto max-h-[78vh] w-auto max-w-full object-contain"
        />
      </dialog>

      <figcaption className="mt-4 text-xs leading-relaxed text-[#6e6e73]">
        {caption}
      </figcaption>
    </figure>
  );
}
