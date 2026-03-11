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

  // Reset state when opened
  useEffect(() => {
    if (open) {
      setPage(0);
      setDetail(null);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          if (detail) setDetail(null);
          else onClose();
        }
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Detail view */}
      {detail ? (
        <div className="relative z-10 bg-card-bg border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto p-0 animate-[fadeIn_0.3s_ease]">
          <button
            onClick={() => setDetail(null)}
            className="absolute top-4 right-4 text-gray-400 hover:text-white z-10 bg-black/50 rounded-full p-1"
          >
            <X size={24} weight="bold" />
          </button>
          <div className="relative w-full aspect-[4/3]">
            <Image
              src={detail.file}
              alt={detail.title}
              fill
              className="object-contain rounded-t-2xl bg-black"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-1">{detail.title}</h3>
            <p className="text-neon-pink text-sm mb-2">{detail.issuer} · {detail.year}</p>
            {detail.description && (
              <p className="text-gray-400 text-sm leading-relaxed">{detail.description}</p>
            )}
          </div>
        </div>
      ) : (
        /* Gallery view */
        <div className="relative z-10 bg-card-bg border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto p-6 sm:p-8 animate-[fadeIn_0.3s_ease]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">
              My <span className="text-gradient">Certificates</span>
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white bg-white/5 rounded-full p-2"
            >
              <X size={20} weight="bold" />
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {slice.map((cert) => (
              <div
                key={cert.title}
                onClick={() => setDetail(cert)}
                className="cert-card group cursor-pointer bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden hover:border-neon-pink/40 transition-all duration-300"
              >
                <div className="relative h-36 overflow-hidden">
                  <Image
                    src={cert.file}
                    alt={cert.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <MagnifyingGlassPlus size={28} className="text-white" weight="bold" />
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-semibold text-white truncate group-hover:text-neon-pink transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-gray-500 text-xs">{cert.issuer} · {cert.year}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={prevPage}
                disabled={page === 0}
                className="cert-nav-btn p-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-neon-pink/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <CaretLeft size={20} weight="bold" />
              </button>
              <span className="text-gray-400 text-sm">
                {page + 1} / {totalPages}
              </span>
              <button
                onClick={nextPage}
                disabled={page === totalPages - 1}
                className="cert-nav-btn p-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-neon-pink/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <CaretRight size={20} weight="bold" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
