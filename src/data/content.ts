import type { ArtVariant } from "@/components/Doodles";

export const PROFILE = {
  name: "Niskala Senandika",
  firstName: "Niskala",
  lastName: "Senandika",
  email: "bukansaya0404@gmail.com",
  skills: ["Finance Analyst", "Illustration"],
};

export const ARTWORKS: Array<{
  id: string;
  title: string;
  variant: ArtVariant;
  caption: string;
  tags: string[];
}> = [
  {
    id: "tumbuh",
    title: "Tumbuh Pelan",
    variant: "tumbuh",
    caption:
      "Studi ilustrasi botani tentang pertumbuhan yang tidak terburu-buru — daun, pot tanah liat, dan satu titik oranye.",
    tags: ["botanical", "pastel", "studi pribadi"],
  },
  {
    id: "langkah",
    title: "Langkah Pertama",
    variant: "langkah",
    caption:
      "Seekor burung kecil membawa pensil melewati bukit sage. Catatan tentang berani mulai sebelum siap.",
    tags: ["karakter", "storybook", "studi pribadi"],
  },
  {
    id: "kopi",
    title: "Kopi & Kolom",
    variant: "kopi",
    caption:
      "Cangkir kopi yang halamannya berubah menjadi kolom catatan. Perjumpaan antara angka dan ritual pagi.",
    tags: ["editorial", "still life", "studi pribadi"],
  },
  {
    id: "angin",
    title: "Peta Angin",
    variant: "angin",
    caption:
      "Layangan di atas perbukitan lembut. Eksplorasi garis angin dan ruang kosong yang ikut bercerita.",
    tags: ["landscape", "garis", "studi pribadi"],
  },
  {
    id: "neraca",
    title: "Bunga Neraca",
    variant: "neraca",
    caption:
      "Timbangan yang menyeimbangkan bunga dan tumpukan koin: visualisasi kecil tentang memilih dan menjaga.",
    tags: ["simbol", "tinta", "studi pribadi"],
  },
  {
    id: "kertas",
    title: "Menara Kertas",
    variant: "kertas",
    caption:
      "Perahu-perahu kertas yang bertumpuk menjadi menara. Tentang ide kecil yang saling menopang.",
    tags: ["collage", "bentuk", "studi pribadi"],
  },
];

export const ARCHIVE = [
  {
    id: "buku-sketsa",
    index: "A",
    title: "Buku Sketsa Keuangan",
    summary: "Ketika catatan arus kas bertemu tinta dan kertas bertekstur.",
    kind: "konsep pribadi",
    detail:
      "Sebuah eksperimen format: menyajikan cara membaca laporan keuangan lewat halaman bergaya jurnal, lengkap dengan anotasi tangan, panah lembut, dan ilustrasi kecil agar angka terasa lebih dekat dibaca.",
    points: [
      "Membedah alur uang menjadi cerita satu halaman",
      "Menggabungkan diagram sederhana dengan tipografi editorial",
      "Fokus pada keterbacaan, bukan hiasan berlebih",
    ],
    tags: ["finance", "editorial", "konsep"],
  },
  {
    id: "kartu-pos",
    index: "B",
    title: "Kartu Pos Analisis",
    summary: "Ringkasan yang ramah dibaca, dikirim seperti salam dari meja kerja.",
    kind: "konsep pribadi",
    detail:
      "Ide kartu pos satu halaman untuk merangkum temuan: satu pertanyaan utama, satu gambaran visual, dan satu kesimpulan singkat. Cocok untuk membuka diskusi tanpa halaman panjang.",
    points: [
      "Satu ide utama per kartu",
      "Ruang kosong yang memberi napas pada data",
      "Bisa dicetak, disimpan, atau ditempel di dinding",
    ],
    tags: ["ringkasan", "visual", "konsep"],
  },
  {
    id: "papan-cerita",
    index: "C",
    title: "Papan Cerita Angka",
    summary: "Menyusun grafik seperti menyusun panel komik yang tenang.",
    kind: "eksperimen visual",
    detail:
      "Latihan bercerita dengan urutan panel: dari konteks, perubahan, hingga pertanyaan lanjutan. Tujuannya membuat grafik mudah diikuti bahkan oleh orang yang tidak bekerja di bidang keuangan.",
    points: [
      "Urutan panel yang membimbing mata",
      "Warna pastel untuk membedakan lapisan informasi",
      "Anotasi tangan sebagai penjelas singkat",
    ],
    tags: ["data story", "sketsa", "konsep"],
  },
  {
    id: "koleksi-stempel",
    index: "D",
    title: "Koleksi Stempel",
    summary: "Tanda-tanda kecil untuk menandai catatan, draf, dan ide yang tumbuh.",
    kind: "eksperimen identitas",
    detail:
      "Kumpulan stempel bergaya cap kertas untuk menandai status sebuah catatan: sedang dipikirkan, siap dibagikan, atau perlu ditinjau lagi. Sebuah cara playful menjaga arsip tetap teratur.",
    points: [
      "Bentuk lingkaran dan garis putus-putus",
      "Palet sage, blush, dan oranye",
      "Dibuat agar terasa seperti cap tangan asli",
    ],
    tags: ["identitas", "stempel", "konsep"],
  },
];

export const NOTES = [
  {
    text: "Angka tanpa cerita hanyalah deretan titik; cerita tanpa angka hanyalah angan.",
    sign: "catatan di pinggir buku",
  },
  {
    text: "Ada yang selesai dalam satu baris, ada yang perlu tiga halaman sketsa dulu.",
    sign: "tentang sabar",
  },
  {
    text: "Kertas yang sedikit miring sering terasa lebih jujur daripada yang terlalu rapi.",
    sign: "tentang meja kerja",
  },
  {
    text: "Setiap tabel punya sudut pandang. Kadang yang paling penting justru yang tidak ikut dikolomkan.",
    sign: "tentang membaca data",
  },
  {
    text: "Pensil memaafkan lebih banyak kesalahan daripada layar. Itu sebabnya aku masih menyimpan keduanya.",
    sign: "tentang alat",
  },
];

export const NOTEBOOK_TABS = [
  {
    id: "struktur",
    label: "Struktur",
    title: "Mulai dari pertanyaan",
    body: "Sebelum membuka lembar angka, aku suka menulis satu pertanyaan yang ingin dijawab. Dari situ kolom mana yang penting, mana yang hanya kebisingan, jadi lebih jelas.",
  },
  {
    id: "arus",
    label: "Arus",
    title: "Ikuti aliran uang",
    body: "Arus kas dibaca seperti aliran air: dari mana masuk, ke mana pergi, dan di titik mana ia bertahan. Membaca arahnya sering lebih mencerahkan daripada menghafal totalnya.",
  },
  {
    id: "risiko",
    label: "Risiko",
    title: "Sisakan ruang untuk perubahan",
    body: "Rencana yang baik menyediakan tempat bagi hal yang tidak terduga. Aku melihat asumsi, sensitivitas, dan batas aman sebagai bagian dari cerita, bukan sekadar lampiran.",
  },
];

export const SKILLS = {
  finance: {
    kicker: "satu sisi meja",
    title: "Finance Analyst",
    summary:
      "Membaca angka dengan teliti, lalu menerjemahkannya menjadi keputusan yang bisa dipahami banyak orang.",
    tags: ["analisis data", "model & anggaran", "arus kas", "laporan & dashboard", "skenario & risiko"],
    detail:
      "Kerja analisis bukan sekadar merangkum tabel, melainkan menemukan pertanyaan yang tepat di balik angka. Pendekatannya: mulai dari konteks bisnis, susun struktur yang bersih, periksa asumsi, lalu sajikan temuan dengan bahasa yang sederhana.",
    chips: ["struktur & ketelitian", "visualisasi yang jujur", "penjelasan tanpa jargon"],
  },
  illustration: {
    kicker: "sisa meja yang lain",
    title: "Illustration",
    summary:
      "Menggambar dunia yang lembut: botani, burung kecil, kolom catatan, dan benda-benda sehari-hari.",
    tags: ["editorial", "botanical", "karakter", "sketsa tinta", "warna pastel"],
    detail:
      "Ilustrasi adalah cara lain untuk mencatat apa yang sedang dipikirkan. Garis tinta yang sedikit tidak beraturan, warna sage dan blush, serta kertas bertekstur memberi ruang bagi cerita untuk bernapas.",
    chips: ["tinta & garis tangan", "palet pastel", "komposisi collage"],
  },
};
