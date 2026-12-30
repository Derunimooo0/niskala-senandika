"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Mail, Menu, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  About,
  Archive,
  Contact,
  FieldNotes,
  Footer,
  Hero,
  IllustrationShelf,
  Notebook,
  Skills,
  type PopAction,
} from "./Sections";
import { PopupContent, type ActivePopup } from "./PopupContent";
import { PROFILE } from "@/data/content";

const LINKS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#ilustrasi", label: "Ilustrasi" },
  { href: "#karya", label: "Karya" },
  { href: "#catatan", label: "Catatan" },
  { href: "#kontak", label: "Kontak" },
];

export function Portfolio() {
  const [active, setActive] = useState<ActivePopup>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const toastTimer = useRef<number | null>(null);
  const reduced = useReducedMotion();

  // A gentle first-visit pop-up that opens like an envelope.
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("niskala-welcomed")) {
        sessionStorage.setItem("niskala-welcomed", "1");
        const timer = window.setTimeout(() => setActive({ kind: "welcome" }), 550);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Private browsing / storage blocked: skip the intro pop-up.
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast("Alamat email disalin ✳");
    } catch {
      showToast(PROFILE.email);
    }
  }, [showToast]);

  const onPop: PopAction = useCallback((popup) => setActive(popup), []);
  const onClose = useCallback(() => setActive(null), []);

  return (
    <>
      <motion.nav
        className="nav"
        aria-label="Navigasi utama"
        initial={reduced ? undefined : { opacity: 0, y: -24, scale: 0.94 }}
        animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        <a href="#beranda" className="nav-brand">
          niskala<span>.</span>
        </a>
        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <motion.button
          type="button"
          className="btn btn--small btn--sage nav-cta"
          onClick={() => onPop({ kind: "letter" })}
          whileHover={reduced ? undefined : { scale: 1.05, rotate: -2 }}
          whileTap={reduced ? undefined : { scale: 0.94 }}
        >
          <Mail size={14} />
          Buka surat
        </motion.button>
        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="paper mobile-menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.86, y: -14 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn--small btn--tangerine"
              style={{ marginTop: 8 }}
              onClick={() => {
                setMenuOpen(false);
                onPop({ kind: "letter" });
              }}
            >
              <Mail size={15} />
              Buka surat
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Hero onPop={onPop} />
        <About onPop={onPop} />
        <Skills onPop={onPop} />
        <Notebook />
        <IllustrationShelf onPop={onPop} />
        <Archive onPop={onPop} />
        <FieldNotes onPop={onPop} />
        <Contact onPop={onPop} onCopy={handleCopy} />
      </main>

      <Footer />

      {/* Floating paper dock */}
      <div className="dock" aria-label="Tombol cepat">
        <motion.button
          type="button"
          className="dock-btn"
          onClick={() => onPop({ kind: "letter" })}
          aria-label="Buka surat"
          title="Buka surat"
          whileHover={reduced ? undefined : { scale: 1.12, rotate: -8 }}
          whileTap={reduced ? undefined : { scale: 0.9 }}
        >
          <Mail size={18} />
        </motion.button>
        <motion.button
          type="button"
          className="dock-btn"
          style={{ background: "var(--apricot)" }}
          onClick={() => onPop({ kind: "stamp" })}
          aria-label="Ambil stempel kebetulan"
          title="Stempel kebetulan"
          whileHover={reduced ? undefined : { scale: 1.12, rotate: 10 }}
          whileTap={reduced ? undefined : { scale: 0.9 }}
        >
          <Sparkles size={18} />
        </motion.button>
        <motion.button
          type="button"
          className="dock-btn"
          style={{ background: "var(--sage)" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
          whileHover={reduced ? undefined : { scale: 1.12, rotate: -6 }}
          whileTap={reduced ? undefined : { scale: 0.9 }}
        >
          <ArrowUp size={18} />
        </motion.button>
      </div>

      <PopupContent active={active} onClose={onClose} onCopy={handleCopy} />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 24 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 18 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
