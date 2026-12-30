"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Copy, Mail, RefreshCw } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Popup } from "./Popup";
import { ShelfArt, StarBurst } from "./Doodles";
import { ARCHIVE, ARTWORKS, PROFILE, SKILLS } from "@/data/content";

export type ActivePopup =
  | { kind: "welcome" }
  | { kind: "letter" }
  | { kind: "about" }
  | { kind: "skill"; id: "finance" | "illustration" }
  | { kind: "art"; index: number }
  | { kind: "archive"; index: number }
  | { kind: "stamp" }
  | { kind: "contact" }
  | null;

type PopupData = {
  kicker: string;
  title: string;
  body: ReactNode;
  wide?: boolean;
};

const STAMPS = [
  { title: "sedang dipikirkan", note: "Ide ini masih berupa coretan di pojok kertas. Itu tidak apa-apa." },
  { title: "siap dibagikan", note: "Sudah dibaca ulang, dirapikan, dan diberi ruang untuk bernapas." },
  { title: "perlu dilihat lagi", note: "Kadang jawaban terbaik muncul saat kita menjauh sebentar dari meja." },
  { title: "ditandai dengan ✳", note: "Detail kecil yang sering luput, tapi membuat seluruh halaman terasa hidup." },
  { title: "kopi dulu, ya", note: "Sebelum membuka spreadsheet atau mengasah pensil, satu tegukan dulu." },
];

export function PopupContent({
  active,
  onClose,
  onCopy,
}: {
  active: ActivePopup;
  onClose: () => void;
  onCopy: () => void;
}) {
  const [stampIndex, setStampIndex] = useState(0);
  const reduced = useReducedMotion();

  if (active?.kind === "welcome") {
    return (
      <Popup open={Boolean(active)} onClose={onClose} bare>
        <StarBurst style={{ width: 58, margin: "0 auto 6px" }} />
        <h2>Halo, selamat datang.</h2>
        <p>
          Ini meja kerja <strong>Niskala Senandika</strong> — tempat angka dan
          ilustrasi berdampingan. Hampir semua yang ada di sini bisa diketuk
          untuk muncul sebagai jendela kertas.
        </p>
        <button type="button" className="btn btn--sage" onClick={onClose}>
          Mulai menjelajah ✳
        </button>
      </Popup>
    );
  }

  const data = getPopupData(active, {
    stampIndex,
    nextStamp: () => setStampIndex((i) => i + 1),
    onCopy,
    reduced,
  });

  return (
    <Popup
      open={Boolean(active)}
      onClose={onClose}
      kicker={data?.kicker}
      title={data?.title}
      wide={data?.wide}
    >
      {data?.body}
    </Popup>
  );
}

function getPopupData(
  active: ActivePopup,
  ctx: {
    stampIndex: number;
    nextStamp: () => void;
    onCopy: () => void;
    reduced: boolean | null;
  },
): PopupData | null {
  if (!active) return null;

  switch (active.kind) {
    case "letter":
      return {
        kicker: `surat pembuka · ${PROFILE.email}`,
        title: "Seperti kartu pos dari meja kerja",
        body: (
          <>
            <p>
              Halo! Aku Niskala. Di satu sisi meja ada tabel, anggaran, dan
              pertanyaan-pertanyaan yang perlu dijawab dengan teliti. Di sisi
              lain ada buku sketsa, pensil, dan tumbuhan yang tumbuh pelan.
            </p>
            <p>
              Aku suka memperlakukan keduanya dengan cara yang sama: mulai dari
              yang sederhana, periksa detailnya, lalu sampaikan dengan jujur
              supaya orang lain ikut paham.
            </p>
            <p>
              Silakan buka kartu, stempel, dan gambar yang ada di sini. Kalau
              ada yang ingin didiskusikan, pintunya selalu terbuka lewat surat
              elektronik di bawah.
            </p>
            <hr className="popup-divider" />
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <span className="stamp">salam dari niskala ✦</span>
              <a className="btn btn--small btn--tangerine" href={`mailto:${PROFILE.email}`}>
                <Mail size={15} />
                Tulis balasan
              </a>
            </div>
          </>
        ),
      };

    case "about":
      return {
        kicker: "halaman yang lebih panjang",
        title: "Tentang Niskala Senandika",
        body: (
          <>
            <p>
              Niskala Senandika adalah nama yang dipakai untuk dua kegiatan yang
              tampak berlawanan tapi ternyata saling menguatkan: analisis
              keuangan dan ilustrasi.
            </p>
            <p>
              Sebagai <strong>Finance Analyst</strong>, fokusnya adalah menyusun
              angka agar menjadi gambaran yang jelas — bukan sekadar deretan
              kolom yang sulit dibaca. Sebagai <strong>illustrator</strong>, ia
              mengumpulkan bentuk-bentuk lembut, warna pastel, dan cerita kecil
              di pinggir halaman.
            </p>
            <p>
              Portofolio ini sengaja dibuat seperti buku sketsa yang bisa
              dibuka-buka: ada catatan, ada kartu pos, ada stempel, dan ada
              ruang kosong yang tidak perlu diisi.
            </p>
            <div className="popup-chips">
              {["teliti", "penasaran", "suka kertas", "suka cerita singkat"].map((c) => (
                <span className="tag" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </>
        ),
      };

    case "skill": {
      const skill = SKILLS[active.id];
      return {
        kicker: skill.kicker,
        title: skill.title,
        body: (
          <>
            <p>{skill.detail}</p>
            <hr className="popup-divider" />
            <span className="eyebrow">yang paling sering dipakai</span>
            <div className="popup-chips">
              {skill.chips.map((chip) => (
                <motion.span
                  key={chip}
                  className="popup-chip"
                  whileHover={ctx.reduced ? undefined : { scale: 1.08, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 340, damping: 17 }}
                >
                  {chip}
                </motion.span>
              ))}
            </div>
            <div className="popup-chips">
              {skill.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </>
        ),
      };
    }

    case "art": {
      const art = ARTWORKS[active.index];
      return {
        kicker: "studi ilustrasi pribadi",
        title: art.title,
        wide: true,
        body: (
          <>
            <div className="popup-art">
              <ShelfArt variant={art.variant} />
            </div>
            <p>{art.caption}</p>
            <div className="popup-chips">
              {art.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </>
        ),
      };
    }

    case "archive": {
      const item = ARCHIVE[active.index];
      return {
        kicker: `${item.kind} · arsip ${item.index}`,
        title: item.title,
        wide: true,
        body: (
          <>
            <p>{item.detail}</p>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <hr className="popup-divider" />
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              {item.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div style={{ marginTop: 22 }}>
              <a className="btn btn--small btn--sage" href={`mailto:${PROFILE.email}`}>
                Diskusikan ide ini
                <ArrowUpRight size={15} />
              </a>
            </div>
          </>
        ),
      };
    }

    case "stamp": {
      const stamp = STAMPS[ctx.stampIndex % STAMPS.length];
      return {
        kicker: "stempel kebetulan",
        title: stamp.title,
        body: (
          <>
            <p>{stamp.note}</p>
            <button
              type="button"
              className="btn btn--small btn--tangerine"
              onClick={ctx.nextStamp}
            >
              <RefreshCw size={15} />
              Stempel lain
            </button>
          </>
        ),
      };
    }

    case "contact":
      return {
        kicker: "kartu kontak",
        title: "Tulis saja suratnya",
        body: (
          <>
            <p>
              Pertanyaan, kolaborasi kecil, atau sekadar salam — semuanya sampai
              di alamat ini:
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="contact-email"
              style={{ margin: "6px 0 22px" }}
            >
              {PROFILE.email}
            </a>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a className="btn btn--tangerine" href={`mailto:${PROFILE.email}`}>
                <Mail size={16} />
                Buka email
              </a>
              <button type="button" className="btn btn--sage" onClick={ctx.onCopy}>
                <Copy size={16} />
                Salin alamat
              </button>
            </div>
            <hr className="popup-divider" />
            <p style={{ fontSize: "0.85rem", margin: 0 }}>
              Niskala Senandika · Finance Analyst &amp; Illustration
            </p>
          </>
        ),
      };

    default:
      return null;
  }
}
