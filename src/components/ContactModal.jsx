"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X, PaperPlaneTilt, CircleNotch } from "@phosphor-icons/react";

const STATUS_STYLES = {
  sending: "text-accent",
  success: "text-green-600",
  error: "text-rose-600",
};

const CONTACT_TARGET_EMAIL = "amandadevyana16@gmail.com";

export default function ContactModal({ open, onClose }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");

  const handleMailto = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    
    const data = Object.fromEntries(new FormData(form));

    // Validasi Isian
    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      setStatus("error");
      setStatusMsg("Tolong isi Nama, Email, dan Pesan terlebih dahulu.");
      return;
    }
    
    setStatus(null);
    setStatusMsg("");

    const subject = encodeURIComponent("Pesan dari Portofolio Amanda Devyana");
    const bodyText = `Halo perkenalkan saya ${data.name.trim()},\n\nPesan:\n${data.message.trim()}`;
    
    // Gunakan URL Web Compose dari Gmail langsung! 
    // Ini menyelesaikan masalah tab "about:blank" dan bekerja sempurna meskipun pengunjung tidak punya aplikasi email.
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_TARGET_EMAIL}&su=${subject}&body=${encodeURIComponent(bodyText)}`;
    
    window.open(gmailLink, "_blank");
  };

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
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
      setStatus(null);
      setStatusMsg("");
    }
  }, [open]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const data = Object.fromEntries(new FormData(form));

    // Honeypot
    if (data._gotcha) return;

    // Basic validation
    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      setStatus("error");
      setStatusMsg("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      setStatus("error");
      setStatusMsg("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setStatusMsg("Sending your message…");

    try {
      // Payload untuk EmailJS REST API
      const emailParams = {
        service_id: "service_3egwfx8",
        template_id: "template_nfof83r", 
        user_id: "ZIjuhS_BDKRqWT146", // Perbaikan huruf besar "I"
        template_params: {
          from_name: data.name.trim(),      // WAJIB ADA di template
          from_email: data.email.trim(),    // WAJIB ADA di template
          message: data.message.trim(),
        }
      };

      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emailParams),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Error: ${errorText || "Periksa kembali Token/ID EmailJS kamu."}`);
      }

      setStatus("success");
      setStatusMsg("Pesan berhasil dikirim via EmailJS!");
      form.reset();

      setTimeout(() => onClose(), 2000);
    } catch (err) {
      setStatus("error");
      setStatusMsg(err.message);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      id="contact-modal-overlay"
    >
      <div className="absolute inset-0 bg-brown-dark/40 backdrop-blur-sm" />

      <div className="relative z-10 bg-card-bg border border-cream-deep rounded-2xl max-w-lg w-full max-h-[90vh] overflow-auto p-6 sm:p-8 shadow-2xl animate-[fadeInScale_0.3s_ease]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-brown-dark tracking-tight">
            Send <span className="text-gradient">Message</span>
          </h3>
          <button
            onClick={onClose}
            className="text-brown-soft/50 hover:text-brown-dark bg-cream-warm hover:bg-cream-deep rounded-lg p-2 transition-all"
            id="contact-modal-close"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <p className="rounded-xl border border-cream-deep bg-cream-warm px-4 py-3 text-sm text-brown-soft">
            Pesan akan dikirim ke <span className="font-semibold text-accent">{CONTACT_TARGET_EMAIL}</span>
          </p>

          {/* Honeypot */}
          <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

          <div>
            <label htmlFor="contact-name" className="text-brown-dark text-sm mb-1.5 block font-medium">
              Name <span className="text-accent">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              className="w-full bg-cream-warm border border-cream-deep rounded-xl px-4 py-3 text-brown-dark placeholder:text-brown-soft/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 transition-all"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="text-brown-dark text-sm mb-1.5 block font-medium">
              Email <span className="text-accent">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              className="w-full bg-cream-warm border border-cream-deep rounded-xl px-4 py-3 text-brown-dark placeholder:text-brown-soft/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 transition-all"
              placeholder="you@example.com"
            />
          </div>



          <div>
            <label htmlFor="contact-message" className="text-brown-dark text-sm mb-1.5 block font-medium">
              Message <span className="text-accent">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              className="w-full bg-cream-warm border border-cream-deep rounded-xl px-4 py-3 text-brown-dark placeholder:text-brown-soft/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 transition-all resize-none"
              placeholder="Tell me about your project…"
            />
          </div>

          {/* Status */}
          {status && (
            <p className={`text-sm text-center ${STATUS_STYLES[status]}`}>{statusMsg}</p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {/* Tombol Kirim EmailJS */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary flex-1 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-60 text-sm shadow-sm hover:shadow-md transition-all"
              id="contact-modal-submit"
            >
              {status === "sending" ? (
                <>
                  <CircleNotch size={18} className="animate-spin" /> Mengirim...
                </>
              ) : (
                <>
                  Kirim via Form <PaperPlaneTilt weight="fill" size={16} />
                </>
              )}
            </button>

            {/* Tombol Kirim Mailto */}
            <button
              type="button"
              onClick={handleMailto}
              disabled={status === "sending"}
              className="bg-transparent border-2 border-brown-dark/10 hover:border-accent hover:bg-cream-warm text-brown-dark flex-1 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all text-sm"
              id="contact-modal-mailto"
            >
              Kirim via Email Murni <PaperPlaneTilt size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
