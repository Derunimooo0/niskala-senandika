"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Copy,
  Mail,
  PenLine,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { PopIn } from "./PopIn";
import {
  BotanicalSprig,
  EnvelopeDoodle,
  FinanceChartDoodle,
  PortraitSketch,
  QuillDoodle,
  ScribbleUnderline,
  ShelfArt,
  StarBurst,
  WhimsicalBird,
} from "./Doodles";
import {
  ARCHIVE,
  ARTWORKS,
  NOTEBOOK_TABS,
  NOTES,
  PROFILE,
  SKILLS,
} from "@/data/content";

export type PopAction = (
  popup:
    | { kind: "letter" }
    | { kind: "about" }
    | { kind: "skill"; id: "finance" | "illustration" }
    | { kind: "art"; index: number }
    | { kind: "archive"; index: number }
    | { kind: "stamp" }
    | { kind: "contact" },
) => void;

const bounce = {
  type: "spring" as const,
  stiffness: 340,
  damping: 17,
};

function PopButton({
  children,
  className = "btn",
  onClick,
  type = "button",
  ariaLabel,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
  style?: React.CSSProperties;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.button
      type={type}
      className={className}
      onClick={onClick}
      aria-label={ariaLabel}
      style={style}
      whileHover={reduced ? undefined : { scale: 1.045, rotate: -1.5 }}
      whileTap={reduced ? undefined : { scale: 0.94 }}
      transition={bounce}
    >
      {children}
    </motion.button>
  );
}

export function Hero({ onPop }: { onPop: PopAction }) {
  return (
    <section className="hero" id="beranda">
      <div className="section-wrap hero-grid">
        <div>
          <PopIn delay={0.02} rotate={-2} amount={0.05}>
            <div className="hero-kicker">
              <span className="stamp">portofolio · edisi kertas</span>
              <span className="hand" style={{ fontSize: "1.2rem", color: "var(--muted)" }}>
                angka &amp; tinta
              </span>
            </div>
          </PopIn>

          <PopIn delay={0.08} rotate={-1} y={34} amount={0.05}>
            <h1 className="display hero-title">
              {PROFILE.firstName}
              <span className="line-2 scribble">
                <em>{PROFILE.lastName}</em>
                <ScribbleUnderline />
              </span>
            </h1>
          </PopIn>

          <PopIn delay={0.16} rotate={-2} amount={0.05}>
            <p className="hero-hand">finance analyst ✦ illustration</p>
          </PopIn>

          <PopIn delay={0.22} y={20} amount={0.05}>
            <p className="hero-copy">
              Aku menyusun angka dan menggambar cerita. Dua cara berbeda untuk
              membaca dunia — keduanya selalu dimulai dari satu lembar kertas
              yang kosong.
            </p>
          </PopIn>

          <PopIn delay={0.28} y={20} amount={0.05}>
            <div className="hero-actions">
              <PopButton onClick={() => onPop({ kind: "letter" })} className="btn btn--sage">
                <Mail size={16} strokeWidth={2.2} />
                Buka surat
              </PopButton>
              <PopButton
                onClick={() =>
                  document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Lihat karya
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </PopButton>
            </div>
          </PopIn>
        </div>

        <div className="hero-collage">
          <PopIn delay={0.14} rotate={3} y={40} amount={0.05} hover>
            <div className="paper paper--blush collage-main">
              <span className="tape tape--top" />
              <div className="art-frame">
                <PortraitSketch />
              </div>
              <div className="collage-caption">
                <span>di meja kerja, antara kalkulator &amp; pensil</span>
                <span style={{ color: "var(--tangerine)" }}>✳</span>
              </div>
            </div>
          </PopIn>

          <PopIn delay={0.3} rotate={-5} y={35} amount={0.05} hover>
            <div className="paper collage-memo">
              <span className="tape tape--top tape--sage" />
              <h3>catatan kecil</h3>
              <p>
                Dua keahlian, satu kebiasaan: memeriksa ulang detail sampai
                ceritanya terasa jujur.
              </p>
            </div>
          </PopIn>

          <PopIn delay={0.38} rotate={-12} y={24} amount={0.05} hover>
            <motion.button
              type="button"
              className="paper paper--sage stamp stamp--round collage-stamp"
              onClick={() => onPop({ kind: "about" })}
              whileTap={{ scale: 0.9 }}
              aria-label="Buka tentang Niskala"
            >
              <span>tentang</span>
              <span>niskala</span>
              <span style={{ color: "var(--tangerine)", fontSize: "1.4rem" }}>✦</span>
            </motion.button>
          </PopIn>

          <PopIn delay={0.44} rotate={10} y={20} amount={0.05}>
            <StarBurst className="collage-star" />
          </PopIn>

          <PopIn delay={0.48} rotate={-6} y={20} amount={0.05} hover>
            <motion.button
              type="button"
              className="collage-bird"
              onClick={() => onPop({ kind: "stamp" })}
              whileHover={{ scale: 1.1, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Buka stempel kebetulan"
            >
              <WhimsicalBird />
            </motion.button>
          </PopIn>

          <PopIn delay={0.52} rotate={5} amount={0.05}>
            <span className="collage-note">buka saja yang menarik ↗</span>
          </PopIn>
        </div>
      </div>

      <PopIn delay={0.1} y={12} amount={0.05}>
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, repeat) => (
              <span key={repeat}>
                finance analyst <b>✳</b> illustration <b>✳</b> catatan pinggir{" "}
                <b>✳</b> kertas &amp; tinta <b>✳</b> angka yang bercerita{" "}
                <b>✳</b> finance analyst <b>✳</b> illustration <b>✳</b> catatan
                pinggir <b>✳</b>
              </span>
            ))}
          </div>
        </div>
      </PopIn>
    </section>
  );
}

export function About({ onPop }: { onPop: PopAction }) {
  return (
    <section className="section" id="tentang">
      <div className="section-wrap">
        <PopIn>
          <div className="section-head">
            <div>
              <span className="eyebrow">halaman satu</span>
              <h2 className="display section-title">
                About <em>Niskala</em>
              </h2>
            </div>
            <p className="section-note">
              Sedikit pengantar sebelum membuka lembar-lembar lain di meja ini.
            </p>
          </div>
        </PopIn>

        <div className="about-spread">
          <PopIn delay={0.08} rotate={-2} hover>
            <div className="paper paper--mint about-left">
              <span className="stamp">halaman catatan</span>
              <p className="hand-quote">
                “Antara tabel yang rapi dan sketsa yang sedikit miring, aku merasa
                paling pulang.”
              </p>
              <p>
                Niskala Senandika bekerja di dua bahasa: bahasa angka untuk
                memahami keadaan, dan bahasa gambar untuk menceritakannya kembali.
              </p>
              <p>
                Halaman ini dikumpulkan seperti buku sketsa — ada yang selesai,
                ada yang masih berupa coretan, dan semuanya boleh dibuka.
              </p>
              <PopButton
                onClick={() => onPop({ kind: "about" })}
                className="btn btn--small btn--tangerine"
              >
                Buka halaman lain
                <ArrowUpRight size={15} />
              </PopButton>
            </div>
          </PopIn>

          <PopIn delay={0.18} rotate={1.5} hover>
            <div className="paper about-right">
              <span className="tape tape--top tape--blush" />
              <span className="eyebrow">yang selalu dibawa</span>
              <h3>Dua keahlian, satu cara memandang.</h3>
              <div className="about-lines">
                <div className="about-line">
                  <span className="num">01</span>
                  <span>
                    <strong>Finance Analyst</strong> — menyusun informasi
                    keuangan supaya bisa dibaca, dipertanyakan, dan dipakai untuk
                    memilih langkah berikutnya.
                  </span>
                </div>
                <div className="about-line">
                  <span className="num">02</span>
                  <span>
                    <strong>Illustration</strong> — menggambar bentuk, tumbuhan,
                    dan makhluk kecil dengan tinta serta warna pastel yang lembut.
                  </span>
                </div>
                <div className="about-line">
                  <span className="num">03</span>
                  <span>
                    <strong>Keduanya</strong> — percaya bahwa penjelasan yang baik
                    boleh bersih sekaligus terasa manusiawi.
                  </span>
                </div>
              </div>
              <PopButton
                onClick={() => onPop({ kind: "letter" })}
                className="btn btn--small btn--sage"
              >
                <PenLine size={15} />
                Baca surat pembuka
              </PopButton>
              <BotanicalSprig className="about-sprig" />
            </div>
          </PopIn>
        </div>
      </div>
    </section>
  );
}

export function Skills({ onPop }: { onPop: PopAction }) {
  return (
    <section className="section" id="keahlian">
      <div className="section-wrap">
        <PopIn>
          <div className="section-head">
            <div>
              <span className="eyebrow">halaman dua</span>
              <h2 className="display section-title">
                Dua <em>dunia</em>, satu meja
              </h2>
            </div>
            <p className="section-note">
              Ketuk salah satu kartu untuk membuka jendela catatannya.
            </p>
          </div>
        </PopIn>

        <div className="skills-grid">
          <PopIn delay={0.06} rotate={-1.5} hover>
            <PopButton
              className="paper skill-card skill-card--finance"
              onClick={() => onPop({ kind: "skill", id: "finance" })}
            >
              <span className="tape tape--top tape--blush" />
              <span className="stamp">sisi kiri</span>
              <h3>
                Finance <em>Analyst</em>
              </h3>
              <p>{SKILLS.finance.summary}</p>
              <div className="skill-art">
                <FinanceChartDoodle />
              </div>
              <div className="skill-tags">
                {SKILLS.finance.tags.slice(0, 4).map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <span className="skill-open">
                buka catatan lengkap <ArrowUpRight size={18} />
              </span>
            </PopButton>
          </PopIn>

          <PopIn delay={0.18} rotate={1.5} hover>
            <PopButton
              className="paper skill-card skill-card--illustration"
              onClick={() => onPop({ kind: "skill", id: "illustration" })}
            >
              <span className="tape tape--top tape--sage" />
              <span className="stamp">sisi kanan</span>
              <h3>
                <em>Illustration</em>
              </h3>
              <p>{SKILLS.illustration.summary}</p>
              <div className="skill-art">
                <QuillDoodle style={{ width: "min(220px, 90%)" }} />
              </div>
              <div className="skill-tags">
                {SKILLS.illustration.tags.slice(0, 4).map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <span className="skill-open">
                buka catatan lengkap <ArrowUpRight size={18} />
              </span>
            </PopButton>
          </PopIn>
        </div>
      </div>
    </section>
  );
}

export function Notebook() {
  const [active, setActive] = useState(0);
  const [chartKey, setChartKey] = useState(0);
  const tab = NOTEBOOK_TABS[active];

  return (
    <section className="section" id="analisis">
      <div className="section-wrap">
        <PopIn>
          <div className="section-head">
            <div>
              <span className="eyebrow">buku catatan</span>
              <h2 className="display section-title">
                Angka yang <em>bercerita</em>
              </h2>
            </div>
            <p className="section-note">
              Cara mendekati data tanpa kehilangan sisi manusianya.
            </p>
          </div>
        </PopIn>

        <div className="notebook-wrap">
          <PopIn delay={0.08} rotate={-1} hover>
            <div className="paper notebook-sheet">
              <span className="tape tape--top tape--sage" />
              <span className="hand" style={{ fontSize: "1.4rem", color: "var(--muted)" }}>
                tiga pertanyaan sebelum mulai
              </span>
              <h3>{tab.title}</h3>
              <div className="notebook-tabs" role="tablist" aria-label="Topik analisis">
                {NOTEBOOK_TABS.map((item, index) => (
                  <PopButton
                    key={item.id}
                    className="notebook-tab"
                    onClick={() => setActive(index)}
                    ariaLabel={item.label}
                  >
                    {item.label}
                  </PopButton>
                ))}
              </div>
              <motion.div
                key={tab.id}
                className="notebook-note"
                role="tabpanel"
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                {tab.body}
              </motion.div>
            </div>
          </PopIn>

          <PopIn delay={0.2} rotate={2} hover>
            <div className="paper notebook-chart">
              <div className="notebook-chart-head">
                <span className="hand">grafik yang ikut tumbuh</span>
                <PopButton
                  onClick={() => setChartKey((k) => k + 1)}
                  className="btn btn--small"
                >
                  <Sparkles size={14} />
                  Munculkan lagi
                </PopButton>
              </div>
              <div key={chartKey}>
                <FinanceChartDoodle animated />
              </div>
              <p className="chart-caption">
                Ilustrasi konsep — bukan data klien atau angka nyata.
              </p>
            </div>
          </PopIn>
        </div>
      </div>
    </section>
  );
}

export function IllustrationShelf({ onPop }: { onPop: PopAction }) {
  return (
    <section className="section" id="ilustrasi">
      <div className="section-wrap">
        <PopIn>
          <div className="section-head">
            <div>
              <span className="eyebrow">rak gambar</span>
              <h2 className="display section-title">
                Koleksi <em>sketsa</em>
              </h2>
            </div>
            <p className="section-note">
              Enam studi ilustrasi pribadi. Setiap gambar bisa dibuka menjadi
              jendela lebih besar.
            </p>
          </div>
        </PopIn>

        <div className="shelf-grid">
          {ARTWORKS.map((art, index) => (
            <PopIn
              key={art.id}
              delay={0.04 * index}
              rotate={index % 3 === 0 ? -2 : index % 3 === 1 ? 1.8 : -1}
              hover
            >
              <PopButton
                className="paper art-card"
                onClick={() => onPop({ kind: "art", index })}
              >
                <span className="tape tape--top" />
                <div className="art-card-frame">
                  <ShelfArt variant={art.variant} />
                </div>
                <div className="art-card-title">
                  <span>{art.title}</span>
                  <ArrowUpRight size={18} />
                </div>
              </PopButton>
            </PopIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Archive({ onPop }: { onPop: PopAction }) {
  return (
    <section className="section" id="karya">
      <div className="section-wrap">
        <PopIn>
          <div className="section-head">
            <div>
              <span className="eyebrow">arsip &amp; eksperimen</span>
              <h2 className="display section-title">
                Paper <em>trail</em>
              </h2>
            </div>
            <p className="section-note">
              Empat eksplorasi konsep pribadi yang menggabungkan analisis dan
              gambar. Bukan proyek klien — murni latihan dan rasa ingin tahu.
            </p>
          </div>
        </PopIn>

        <div className="archive-list">
          {ARCHIVE.map((item, index) => (
            <PopIn key={item.id} delay={0.05 * index} rotate={index % 2 ? 0.6 : -0.6} hover>
              <PopButton
                className="paper archive-row"
                onClick={() => onPop({ kind: "archive", index })}
              >
                <span className="archive-index">{item.index}</span>
                <div className="archive-body">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <span className="tag">{item.kind}</span>
                <span className="archive-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </PopButton>
            </PopIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FieldNotes({ onPop }: { onPop: PopAction }) {
  const [index, setIndex] = useState(0);
  const displayed = [0, 1, 2].map((offset) => NOTES[(index + offset) % NOTES.length]);

  return (
    <section className="section notes-band" id="catatan">
      <div className="section-wrap">
        <div className="notes-layout">
          <PopIn rotate={-2}>
            <span className="eyebrow">catatan pinggir</span>
            <h2 className="display section-title" style={{ marginTop: 14 }}>
              Kalimat <em>sisipan</em>
            </h2>
            <p className="section-note" style={{ marginTop: 20, maxWidth: 340 }}>
              Seperti coretan di tepi halaman buku tua: singkat, sedikit lucu,
              dan kadang perlu dibaca dua kali.
            </p>
            <div style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <PopButton
                onClick={() => {
                  setIndex((i) => (i + 1) % NOTES.length);
                  onPop({ kind: "stamp" });
                }}
                className="btn btn--sage"
              >
                <Shuffle size={15} />
                Kartu acak
              </PopButton>
            </div>
          </PopIn>

          <div className="notes-stack">
            {displayed.map((note, stackIndex) => (
              <PopIn
                key={`${note.text}-${stackIndex}`}
                delay={0.06 * stackIndex}
                rotate={stackIndex === 0 ? -3 : stackIndex === 1 ? 2 : -1.5}
                y={18}
                amount={0.05}
                hover
                style={{
                  position: "absolute",
                  inset:
                    stackIndex === 0
                      ? 0
                      : `${stackIndex * 14}px ${stackIndex * 14}px auto auto`,
                  width: stackIndex === 0 ? "100%" : "88%",
                  height: stackIndex === 0 ? "320px" : "280px",
                  zIndex: 8 - stackIndex,
                }}
              >
                <PopButton
                  className="paper note-card"
                  onClick={() => setIndex((i) => (i + 1) % NOTES.length)}
                >
                  <span className="hand" style={{ fontSize: "1.2rem", color: "var(--muted)" }}>
                    {stackIndex === 0 ? "sedang dibaca" : "lembar berikutnya"}
                  </span>
                  <blockquote>“{note.text}”</blockquote>
                  <span className="hand">— {note.sign}</span>
                </PopButton>
              </PopIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact({
  onPop,
  onCopy,
}: {
  onPop: PopAction;
  onCopy: () => void;
}) {
  return (
    <section className="section" id="kontak">
      <div className="section-wrap">
        <PopIn rotate={-0.8} hover>
          <div className="paper contact-card">
            <span className="tape tape--top tape--sage" />
            <div>
              <span className="eyebrow">come visit us</span>
              <h2 className="display">
                Yuk <em>berbincang!</em>
              </h2>
              <p style={{ maxWidth: 440, lineHeight: 1.75, color: "var(--muted)", margin: "0 0 8px" }}>
                Punya pertanyaan tentang angka, ilustrasi, atau sekadar ingin
                bertukar catatan? Surat kecil selalu dibuka dengan senang.
              </p>
              <a className="contact-email" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <div className="contact-actions">
                <PopButton onClick={onCopy} className="btn btn--tangerine">
                  <Copy size={15} />
                  Salin alamat
                </PopButton>
                <PopButton
                  onClick={() => onPop({ kind: "contact" })}
                  className="btn btn--sage"
                >
                  <Mail size={15} />
                  Buka kartu kontak
                </PopButton>
              </div>
            </div>

            <div className="contact-art">
              <PopIn delay={0.12} rotate={-5} y={16}>
                <EnvelopeDoodle style={{ width: "min(280px, 100%)" }} />
              </PopIn>
              <span
                className="hand"
                style={{
                  position: "absolute",
                  bottom: 4,
                  right: 10,
                  fontSize: "1.35rem",
                  rotate: "6deg",
                }}
              >
               thank YOU! ✳
              </span>
            </div>
          </div>
        </PopIn>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer-band">
      <div className="section-wrap footer-inner">
        <div>
          <div className="footer-thanks">Thank YOU!</div>
          <p className="footer-meta" style={{ margin: "10px 0 0" }}>
            Niskala Senandika · Finance Analyst &amp; Illustration
          </p>
        </div>
        <div className="footer-meta">
          dibuat dengan kertas, tinta, angka &amp; banyak pop-up
          <br />
          <a href={`mailto:${PROFILE.email}`} style={{ textDecoration: "underline" }}>
            {PROFILE.email}
          </a>
        </div>
        <PopButton
          className="btn btn--small"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Kembali ke atas ↑
        </PopButton>
      </div>
    </footer>
  );
}
