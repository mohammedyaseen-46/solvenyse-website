"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone, Plus, X, Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/**
 * LIVE CHAT INTEGRATION:
 * Swap the panel below for your real provider (e.g. Tawk.to, Crisp, Intercom).
 * Typically this means dropping the provider's <script> tag in app/layout.tsx
 * just before </body>, then this component can be removed or kept as a
 * custom launcher that calls the provider's JS API to open its widget.
 *
 * <script src="https://embed.tawk.to/YOUR_PROPERTY_ID/default" async></script>
 */

export default function FloatingActions() {
  const [contactOpen, setContactOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi Solvenyse team, I'd like to talk about a project."
  )}`;

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
      {/* Placeholder live chat popup */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="Chat with us"
            className="w-[85vw] max-w-[320px] overflow-hidden rounded-2xl border border-white/10 bg-ink-400 shadow-2xl"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-primary-800 to-primary-600 px-4 py-3.5">
              <div>
                <p className="text-sm font-semibold text-white">Chat with us</p>
                <p className="text-xs text-white/70">Usually replies within an hour</p>
              </div>
              <button
                aria-label="Close chat"
                onClick={() => setChatOpen(false)}
                className="rounded-full p-1 text-white/80 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 p-4">
              {/* PLACEHOLDER: replace this static bubble + input with your chat provider's embed */}
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/5 px-3.5 py-2.5 text-sm text-silver-200">
                👋 Hi there! Tell us a bit about your project and we&apos;ll get back to you shortly.
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                <input
                  type="text"
                  placeholder="Type a message…"
                  disabled
                  className="w-full bg-transparent text-sm text-silver-400 placeholder:text-silver-600 focus:outline-none"
                  aria-label="Chat message (connect a chat provider to enable)"
                />
                <Send className="h-4 w-4 shrink-0 text-silver-600" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp + Call expandable options */}
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.16 }}
            className="flex flex-col items-end gap-3"
          >
            <a
              href={siteConfig.contact.phoneHref}
              aria-label="Call Solvenyse Technologies"
              className="flex items-center gap-2 rounded-full bg-ink-400 py-2.5 pl-4 pr-2.5 text-sm font-medium text-white shadow-card border border-white/10 hover:border-signal/50"
            >
              Call us
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600">
                <Phone className="h-4 w-4" />
              </span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Solvenyse Technologies on WhatsApp"
              className="flex items-center gap-2 rounded-full bg-ink-400 py-2.5 pl-4 pr-2.5 text-sm font-medium text-white shadow-card border border-white/10 hover:border-signal/50"
            >
              WhatsApp
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]">
                <MessageCircle className="h-4 w-4" />
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setChatOpen((v) => !v);
            setContactOpen(false);
          }}
          aria-label={chatOpen ? "Close chat widget" : "Open chat widget"}
          aria-expanded={chatOpen}
          className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/10 bg-ink-400 text-white shadow-card transition-colors hover:border-signal/50"
        >
          <MessageCircle className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => {
            setContactOpen((v) => !v);
            setChatOpen(false);
          }}
          aria-label={contactOpen ? "Close contact options" : "Open contact options"}
          aria-expanded={contactOpen}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-glow transition-transform hover:bg-primary-500"
        >
          <motion.span animate={{ rotate: contactOpen ? 135 : 0 }} transition={{ duration: 0.2 }}>
            <Plus className="h-6 w-6" />
          </motion.span>
        </button>
      </div>
    </div>
  );
}
