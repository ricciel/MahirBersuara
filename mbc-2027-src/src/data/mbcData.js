export const MBC_INFO = {
  name: 'Mahir Bersuara Competition',
  shortName: 'MBC 2027',
  tagline: 'Speak Up, Stand Out!',
  closingTagline: 'Suaramu, langkahmu, perubahanmu.',
  instagram: '@mahir.bersuara',
  instagramUrl: 'https://instagram.com/mahir.bersuara',
  fee: 'Rp25.000',
  ageRange: '13–22 tahun (Pelajar min. SMP & Umum)',
  deadlineISO: '2027-02-28T23:59:00+07:00',
  hashtags: '#MBC2027 #SpeakUpStandOut',
};

export const TIMELINE = [
  {
    phase: 'Fase 01',
    date: '15 Januari – 28 Februari 2027',
    title: 'Pendaftaran, Unggah Twibbon & Video',
    desc: 'Lengkapi formulir, selesaikan pembayaran Rp25.000, unggah twibbon, ikuti pembekalan, dan submit video Reels sebelum 28 Feb 2027 pukul 23.59 WIB.',
    status: 'active',
  },
  {
    phase: 'Fase 02',
    date: 'Maret 2027',
    title: 'Penjurian & Penghitungan Engagement',
    desc: 'Dewan juri menilai seluruh karya berdasarkan rubrik resmi, sekaligus penghitungan views dan likes untuk kategori Juara Favorit.',
    status: 'upcoming',
  },
  {
    phase: 'Fase 03',
    date: 'Maret 2027 (Tanggal Menyusul)',
    title: 'Awarding Ceremony (Hybrid)',
    desc: 'Acara puncak pengumuman pemenang diselenggarakan secara hybrid sehingga peserta di luar Jabodetabek tetap dapat hadir.',
    status: 'upcoming',
  },
];

export const REGISTRATION_STEPS = [
  {
    step: 1,
    title: 'Isi Formulir Pendaftaran',
    desc: 'Scan QR Code atau klik tombol pendaftaran untuk mengisi data diri dan memilih cabang lomba.',
  },
  {
    step: 2,
    title: 'Bayar Biaya Pendaftaran',
    desc: 'Transfer Rp25.000 ke rekening / e-wallet panitia beserta nama pemilik, lalu unggah bukti bayar.',
  },
  {
    step: 3,
    title: 'Unggah Twibbon di Instagram',
    desc: 'Pastikan akun Instagram pribadi tidak diprivat selama masa lomba dan penilaian.',
  },
  {
    step: 4,
    title: 'Masuk Grup WhatsApp Peserta',
    desc: 'Dapatkan informasi pembekalan, naskah, dan koordinasi teknis langsung dari panitia.',
  },
  {
    step: 5,
    title: 'Pembekalan & Unggah Video',
    desc: 'Ikuti pembekalan, rekam video one-take (2–3 menit), dan unggah sebagai IG Reels sebelum 28 Februari 2027 pukul 23.59 WIB.',
  },
];

export const TRACKS = {
  mc: {
    id: 'mc',
    title: 'MC Semi Formal',
    subtitle: 'Membawakan acara berdasarkan naskah yang disediakan panitia.',
    badge: 'Bahasa Indonesia',
    highlight: 'Peserta membawakan acara semi formal dengan penguasaan naskah, artikulasi jelas, serta pembawaan yang hangat dan interaktif.',
    note: 'Naskah resmi tersedia melalui QR Code di Guidebook. Jika terdapat kendala, hubungi contact person via DM Instagram @mahir.bersuara.',
    rubric: [
      { aspect: 'Vokal, artikulasi, dan intonasi', weight: 30 },
      { aspect: 'Penguasaan naskah dan kelancaran', weight: 25 },
      { aspect: 'Ekspresi dan gestur', weight: 20 },
      { aspect: 'Pembawaan dan interaksi', weight: 15 },
      { aspect: 'Penampilan dan kerapian', weight: 10 },
    ],
  },
  speech: {
    id: 'speech',
    title: 'English Speech',
    subtitle: 'Menyampaikan pidato bahasa Inggris sesuai tema.',
    badge: 'English',
    theme: '“Indonesia Is Not Healthy Yet: Speak Up, Heal the Nation”',
    highlight: 'Present a clear problem, your point of view, and a realistic solution. Cite the source of any data you mention.',
    angles: [
      {
        title: 'Physical Health & Access',
        desc: 'Physical health and access to healthcare across communities.',
      },
      {
        title: 'Mental Health',
        desc: 'Mental health awareness and support among young people.',
      },
      {
        title: 'Environmental Health',
        desc: 'Environmental health: air quality, clean water, and waste management.',
      },
      {
        title: 'Digital & Social Health',
        desc: 'Hoaxes, cyberbullying, and healthy online habits.',
      },
    ],
    rubric: [
      { aspect: 'Content and relevance', weight: 30 },
      { aspect: 'Pronunciation and intonation', weight: 25 },
      { aspect: 'Fluency and language use', weight: 25 },
      { aspect: 'Expression and gesture', weight: 15 },
      { aspect: 'Time management', weight: 5 },
    ],
  },
};

export const VIDEO_RULES = [
  'Video karya asli peserta, dibuat khusus untuk MBC 2027, dan belum pernah dilombakan.',
  'Durasi 2–3 menit, format vertikal (Reels), dengan suara dan gambar yang jelas.',
  'Direkam dalam satu kali pengambilan (one-take) tanpa potongan, tanpa dubbing atau suara buatan AI.',
  'Berpakaian rapi dan sopan sesuai ketentuan.',
  'Diunggah sebagai Instagram Reels, collab & tag akun @mahir.bersuara, serta gunakan hashtag #MBC2027 #SpeakUpStandOut.',
  'Konten tidak mengandung SARA, pornografi, kekerasan, ujaran kebencian, atau kampanye politikal.',
];
