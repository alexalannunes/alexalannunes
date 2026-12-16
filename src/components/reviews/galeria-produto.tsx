"use client";

import { useState } from "react";

interface GaleriaProdutoProps {
  imagens: string[];
  alt: string;
}

export function GaleriaProduto({ imagens, alt }: GaleriaProdutoProps) {
  const fotos = imagens.filter(Boolean);
  const [ativa, setAtiva] = useState(0);
  const indice = Math.min(ativa, Math.max(fotos.length - 1, 0));

  if (fotos.length === 0) return null;

  return (
    <div className="mt-6">
      <div className="overflow-hidden rounded-3xl border border-[#e0e3e7] bg-white shadow-sm">
        <img
          src={fotos[indice]}
          alt={alt}
          className="aspect-[4/3] w-full bg-[#f2f0ed] object-contain p-6"
        />
      </div>
      {fotos.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {fotos.map((foto, i) => (
            <button
              key={foto}
              type="button"
              onClick={() => setAtiva(i)}
              aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
              aria-pressed={i === indice}
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-white shadow-sm transition ${
                i === indice
                  ? "border-[#0b57d0]"
                  : "border-[#e0e3e7] hover:border-[#b8c7dd]"
              }`}
            >
              <img
                src={foto}
                alt=""
                loading="lazy"
                className="h-full w-full object-contain p-1"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
