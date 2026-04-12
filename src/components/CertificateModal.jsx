"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  X,
  CaretLeft,
  CaretRight,
  MagnifyingGlassPlus,
} from "@phosphor-icons/react";
import { certificates } from "@/data/certificates";

const PER_PAGE = 6;

export default function CertificateModal({ open, onClose }) {
  const [page, setPage] = useState(0);
  const [detail, setDetail] = useState(null);

  const totalPages = Math.ceil(certificates.length / PER_PAGE);
  const slice = useMemo(
    () => certificates.slice(page * PER_PAGE, (page + 1) * PER_PAGE),
    [page]
  );

  const prevPage = () => setPage((p) => Math.max(0, p - 1));
  const nextPage = () => setPage((p) => Math.min(totalPages - 1, p + 1));

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        if (detail) setDetail(null);
        else onClose();
      }
    },
    [detail, onClose]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);

  useEffect(() => {
    if (open) {
      const raf = requestAnimationFrame(() => {
        setPage(0);
        setDetail(null);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-start sm:items-center justify-center px-3 sm:px-4 py-6 sm:py-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          if (detail) setDetail(null);
          else onClose();
        }
      }}
      id="certificate-modal-overlay"
    >
      <div className="absolute inset-0 bg-brown-dark/40 backdrop-blur-sm" />

      {detail ? (
        <div className="relative z-10 bg-card-bg border border-cream-deep rounded-2xl max-w-2xl w-full max-h-[92svh] overflow-auto p-0 shadow-2xl animate-[fadeInScale_0.3s_ease]">
          <button
            onClick={() => setDetail(null)}
            className="absolute top-4 right-4 text-brown-soft/50 hover:text-brown-dark z-10 bg-cream-warm hover:bg-cream-deep rounded-lg p-1.5 transition-all"
            id="cert-detail-close"
          >
            <X size={20} weight="bold" />
          </button>
          <div className="relative w-full aspect-[4/3] bg-cream-warm">
            <Image
              src={detail.file}
              alt={detail.title}
              fill
              className="object-contain rounded-t-2xl"
            />
          </div>
          <div className="p-4 sm:p-6">
            <h3 className="text-lg font-bold text-brown-dark mb-1">{detail.title}</h3>
            <p className="text-accent text-sm mb-2">{detail.issuer} · {detail.year}</p>
            {detail.description && (
              <p className="text-brown-soft text-sm leading-relaxed">{detail.description}</p>
            )}
          </div>
        </div>
      ) : (
        <div className="relative z-10 bg-card-bg border border-cream-deep rounded-2xl max-w-4xl w-full max-h-[92svh] overflow-auto p-4 sm:p-8 shadow-2xl animate-[fadeInScale_0.3s_ease]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-brown-dark tracking-tight">
              My <span className="text-gradient">Certificates</span>
            </h3>
            <button
              onClick={onClose}
              className="text-brown-soft/50 hover:text-brown-dark bg-cream-warm hover:bg-cream-deep rounded-lg p-2 transition-all"
              id="cert-modal-close"
            >
              <X size={18} weight="bold" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {slice.map((cert) => (
              <div
                key={cert.title}
                onClick={() => setDetail(cert)}
                className="cert-card group cursor-pointer"
                id={`cert-card-${cert.title.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <div className="relative h-36 overflow-hidden bg-cream-warm">
                  <Image
                    src={cert.file}
                    alt={cert.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-brown-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <MagnifyingGlassPlus size={24} className="text-white" weight="bold" />
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-semibold text-brown-dark truncate group-hover:text-accent transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-brown-soft/60 text-xs">{cert.issuer} · {cert.year}</p>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={prevPage}
                disabled={page === 0}
                className="p-2 rounded-lg border border-cream-deep text-brown-soft hover:text-brown-dark hover:border-accent/30 hover:bg-cream-warm disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                id="cert-page-prev"
              >
                <CaretLeft size={18} weight="bold" />
              </button>
              <span className="text-brown-soft text-sm font-medium">
                {page + 1} / {totalPages}
              </span>
              <button
                onClick={nextPage}
                disabled={page === totalPages - 1}
                className="p-2 rounded-lg border border-cream-deep text-brown-soft hover:text-brown-dark hover:border-accent/30 hover:bg-cream-warm disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                id="cert-page-next"
              >
                <CaretRight size={18} weight="bold" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
