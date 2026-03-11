"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X, PaperPlaneTilt, CircleNotch } from "@phosphor-icons/react";

const STATUS_STYLES = {
  sending: "text-cyan-400",
  success: "text-green-400",
  error: "text-rose-400",
};

const CONTACT_TARGET_EMAIL = "amandadevyana16@gmail.com";

export default function ContactModal({ open, onClose }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const [statusMsg, setStatusMsg] = useState("");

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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          subject: data.subject?.trim() || "Kolaborasi dari Portfolio",
          message: data.message.trim(),
        }),
      });

      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(body.error || "Failed to send message");
      }

      if (body.fallback && body.mailtoUrl) {
        window.location.href = body.mailtoUrl;
      }

      setStatus("success");
      setStatusMsg(
        body.message || `Message sent successfully to ${body.targetEmail || CONTACT_TARGET_EMAIL}!`
      );
      form.reset();

      setTimeout(() => onClose(), 1400);
    } catch (err) {
      setStatus("error");
      setStatusMsg(err.message || "Something went wrong. Try again later.");
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <div className="relative z-10 bg-card-bg border border-white/10 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-auto p-6 sm:p-8 animate-[fadeIn_0.3s_ease]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">
            Send <span className="text-gradient">Message</span>
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white bg-white/5 rounded-full p-2"
          >
            <X size={20} weight="bold" />
          </button>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <p className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
            Pesan akan dikirim ke <span className="font-semibold text-neon-pink">{CONTACT_TARGET_EMAIL}</span>
          </p>

          {/* Honeypot */}
          <input
            type="text"
            name="_gotcha"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div>
            <label htmlFor="contact-name" className="text-gray-300 text-sm mb-1 block">
              Name <span className="text-neon-pink">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-neon-pink focus:outline-none transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="text-gray-300 text-sm mb-1 block">
              Email <span className="text-neon-pink">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-neon-pink focus:outline-none transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="contact-subject" className="text-gray-300 text-sm mb-1 block">
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              defaultValue="Kolaborasi dari Portfolio"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-neon-pink focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="text-gray-300 text-sm mb-1 block">
              Message <span className="text-neon-pink">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-neon-pink focus:outline-none transition-colors resize-none"
              placeholder="Tell me about your project…"
            />
          </div>

          {/* Status */}
          {status && (
            <p className={`text-sm ${STATUS_STYLES[status]}`}>{statusMsg}</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-neon w-full text-white py-3 rounded-full font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <CircleNotch size={20} className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send Message <PaperPlaneTilt weight="bold" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
