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

    // Validate required fields
    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      setStatus("error");
      setStatusMsg("Please fill in your name, email, and message first.");
      return;
    }
    
    setStatus(null);
    setStatusMsg("");

    const subject = encodeURIComponent("Message from Amanda Devyana's Portfolio");
    const bodyText = `Hi, I\'m ${data.name.trim()},\n\nMessage:\n${data.message.trim()}`;
    
    // Use Gmail's web compose URL directly.
    // This avoids the about:blank issue and works even if the visitor does not have a mail app.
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
      // Payload for the EmailJS REST API
      const emailParams = {
        service_id: "service_3egwfx8",
        template_id: "template_nfof83r", 
        user_id: "ZIjuhS_BDKRqWT146", // Corrected uppercase "I"
        template_params: {
          from_name: data.name.trim(),      // Required in the template
          from_email: data.email.trim(),    // Required in the template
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
        throw new Error(`Error: ${errorText || "Please check your EmailJS token or ID."}`);
      }

      setStatus("success");
      setStatusMsg("Message sent successfully via EmailJS!");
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
      className="fixed inset-0 z-[1000] flex items-start sm:items-center justify-center px-3 sm:px-4 py-6 sm:py-8"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      id="contact-modal-overlay"
    >
      <div className="absolute inset-0 bg-brown-dark/40 backdrop-blur-sm" />

      <div className="relative z-10 bg-card-bg border border-cream-deep rounded-2xl max-w-lg w-full max-h-[92svh] overflow-auto p-4 sm:p-8 shadow-2xl animate-[fadeInScale_0.3s_ease]">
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
            The message will be sent to <span className="font-semibold text-accent">{CONTACT_TARGET_EMAIL}</span>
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
            {/* Send via EmailJS */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary flex-1 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-60 text-sm shadow-sm hover:shadow-md transition-all"
              id="contact-modal-submit"
            >
              {status === "sending" ? (
                <>
                  <CircleNotch size={18} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send via Form <PaperPlaneTilt weight="fill" size={16} />
                </>
              )}
            </button>

            {/* Send via mailto */}
            <button
              type="button"
              onClick={handleMailto}
              disabled={status === "sending"}
              className="bg-transparent border-2 border-brown-dark/10 hover:border-accent hover:bg-cream-warm text-brown-dark flex-1 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all text-sm"
              id="contact-modal-mailto"
            >
              Send via Email <PaperPlaneTilt size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
