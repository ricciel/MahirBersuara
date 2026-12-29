import React, { useState, useEffect } from 'react';
import {
  Mic,
  MessageSquareQuote,
  Calendar,
  CheckCircle2,
  QrCode,
  Sparkles,
  Award,
  Video,
  Copy,
  Check,
  Instagram,
  Clock,
  Users,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  X,
  Globe,
} from 'lucide-react';
import { MBC_INFO, TIMELINE, REGISTRATION_STEPS, TRACKS, VIDEO_RULES } from './data/mbcData';

const UI_TEXT = {
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      tracks: 'Cabang Lomba',
      timeline: 'Timeline',
      steps: 'Alur Daftar',
      tools: 'Reels Generator',
      register: 'Daftar Sekarang',
    },
    hero: {
      badge: 'Portal Resmi Kompetisi • MBC 2027',
      desc: 'Kompetisi public speaking nasional untuk pelajar (min. SMP) dan umum usia 13–22 tahun. Latih keberanian, sampaikan gagasan, dan tunjukkan karaktermu lewat suara.',
      deadline: 'Batas Pengumpulan Karya: 28 Februari 2027 • 23:59 WIB',
      ctaQr: 'Scan QR Pendaftaran',
      ctaTracks: 'Lihat Cabang & Rubrik',
      timerLabels: ['Hari', 'Jam', 'Menit', 'Detik'],
    },
    about: [
      {
        title: 'Peserta',
        desc: 'Terbuka untuk pelajar (minimal SMP) dan umum berusia 13–22 tahun. Akun Instagram wajib tidak diprivat selama masa lomba.',
      },
      {
        title: 'Format Hybrid',
        desc: 'Pendaftaran, pembekalan, dan pengumpulan karya dilakukan online (Zoom, IG, WhatsApp). Awarding dilaksanakan secara hybrid.',
      },
      {
        title: 'Biaya & Hadiah',
        desc: 'Biaya pendaftaran Rp25.000. Tersedia Juara 1, 2, 3 (penilaian juri) serta Juara Favorit (views & likes terbanyak).',
      },
    ],
    tracks: {
      heading: 'Cabang Lomba & Rubrik Penilaian',
      sub: 'Pilih cabang lomba untuk melihat tema, ketentuan khusus, dan bobot penilaian juri.',
      themeLabel: 'Tema Resmi',
      anglesLabel: 'Pilihan Sub-Tema (Angles)',
      rubricTitle: 'Kriteria Penilaian',
      rubricNote: 'Keputusan juri bersifat mutlak dan tidak dapat diganggu gugat.',
    },
    timeline: {
      heading: 'Timeline Kompetisi',
      active: 'Pendaftaran Dibuka',
      upcoming: 'Segera Hadir',
    },
    steps: {
      heading: 'Alur Pendaftaran',
      sub: 'Klik langkah di bawah untuk menandai progres pendaftaranmu.',
      videoHeading: 'Ketentuan Video Reels',
    },
    tools: {
      badge: 'Alat Bantu Peserta',
      heading: 'Instagram Reels Caption Generator',
      sub: 'Buat caption otomatis lengkap dengan hashtag wajib & reminder collab @mahir.bersuara.',
      namePlaceholder: 'Nama Lengkap',
      handlePlaceholder: 'Username IG (cth: @kamu)',
      copy: 'Salin Caption',
      copied: 'Caption Disalin!',
    },
    footer: {
      dm: 'DM Instagram @mahir.bersuara',
    },
    modal: {
      title: 'QR Pendaftaran MBC 2027',
      sub: 'Scan barcode ini untuk menuju formulir pendaftaran resmi.',
      help: 'Ada kendala? DM Instagram @mahir.bersuara',
    },
  },
  en: {
    nav: {
      home: 'Main Site',
      about: 'About',
      tracks: 'Categories',
      timeline: 'Timeline',
      steps: 'How to Register',
      tools: 'Reels Generator',
      register: 'Register Now',
    },
    hero: {
      badge: 'Official Competition Portal • MBC 2027',
      desc: 'National public speaking competition for students (min. Junior High) and general public aged 13–22. Build confidence, share ideas, and show your character through your voice.',
      deadline: 'Submission Deadline: February 28, 2027 • 23:59 WIB',
      ctaQr: 'Scan Registration QR',
      ctaTracks: 'View Categories & Rubric',
      timerLabels: ['Days', 'Hours', 'Minutes', 'Seconds'],
    },
    about: [
      {
        title: 'Participants',
        desc: 'Open to students (min. Junior High) and the general public aged 13–22. Your Instagram account must be public during the competition.',
      },
      {
        title: 'Hybrid Format',
        desc: 'Registration, briefing, and video submission are held online (Zoom, IG, WhatsApp). The Awarding Ceremony will be held in hybrid format.',
      },
      {
        title: 'Fee & Awards',
        desc: 'Registration fee is Rp25,000. Awards include 1st, 2nd, 3rd Place (jury decision) and Favorite Winner (most views & likes).',
      },
    ],
    tracks: {
      heading: 'Categories & Judging Rubric',
      sub: 'Select a category to view the official theme, guidelines, and judging weights.',
      themeLabel: 'Official Theme',
      anglesLabel: 'Sub-Theme Angles',
      rubricTitle: 'Judging Criteria',
      rubricNote: 'The jury’s decision is final and cannot be contested.',
    },
    timeline: {
      heading: 'Competition Timeline',
      active: 'Registration Open',
      upcoming: 'Coming Soon',
    },
    steps: {
      heading: 'Registration Flow',
      sub: 'Click each step below to track your registration progress.',
      videoHeading: 'Reels Video Guidelines',
    },
    tools: {
      badge: 'Smart Participant Tool',
      heading: 'Instagram Reels Caption Generator',
      sub: 'Generate your official caption complete with required hashtags & @mahir.bersuara collab reminder.',
      namePlaceholder: 'Full Name',
      handlePlaceholder: 'IG Handle (e.g. @you)',
      copy: 'Copy Caption',
      copied: 'Caption Copied!',
    },
    footer: {
      dm: 'DM Instagram @mahir.bersuara',
    },
    modal: {
      title: 'MBC 2027 Registration QR',
      sub: 'Scan this QR code to open the official registration form.',
      help: 'Need help? DM Instagram @mahir.bersuara',
    },
  },
};

function BrandWordmark({ light = true }) {
  return (
    <div className="inline-flex flex-col items-end leading-none select-none">
      <span
        className={`font-serif-display italic text-sm sm:text-base font-medium tracking-wide ${
          light ? 'text-[#EAD9B5]' : 'text-[#400000]'
        }`}
      >
        mahir
      </span>
      <span
        className={`font-serif-display text-lg sm:text-xl font-bold tracking-tight -mt-1 ${
          light ? 'text-[#FFEEDA]' : 'text-[#400000]'
        }`}
      >
        . bersuara
      </span>
    </div>
  );
}

function CountdownTimer({ labels }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(MBC_INFO.deadlineISO).getTime();
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: labels[0], value: timeLeft.days },
    { label: labels[1], value: timeLeft.hours },
    { label: labels[2], value: timeLeft.minutes },
    { label: labels[3], value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-[#4F1100]/80 border border-[#DBBD9E]/35 rounded-xl py-3 px-2 text-center backdrop-blur-md shadow-lg"
        >
          <div className="font-serif-display text-2xl sm:text-3xl font-bold text-[#EAD9B5] tabular-nums">
            {String(item.value).padStart(2, '0')}
          </div>
          <div className="text-[11px] uppercase tracking-wider text-[#FFEEDA]/75 mt-0.5">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('id');
  const [activeTrack, setActiveTrack] = useState('mc');
  const [checkedSteps, setCheckedSteps] = useState([]);
  const [showQrModal, setShowQrModal] = useState(false);

  const [genName, setGenName] = useState('');
  const [genHandle, setGenHandle] = useState('');
  const [genTrack, setGenTrack] = useState('MC Semi Formal');
  const [copied, setCopied] = useState(false);

  const t = UI_TEXT[lang];

  const toggleStep = (stepNum) => {
    setCheckedSteps((prev) =>
      prev.includes(stepNum) ? prev.filter((s) => s !== stepNum) : [...prev, stepNum]
    );
  };

  const handleFormatted = genHandle
    ? genHandle.startsWith('@')
      ? genHandle
      : '@' + genHandle
    : '@username';

  const generatedCaption =
    lang === 'id'
      ? `Halo, Teman Tutur! Saya ${genName || '[Nama Lengkap]'} (${handleFormatted}) siap tampil di Mahir Bersuara Competition 2027 cabang ${genTrack}! 🎙️✨\n\nSuaramu, langkahmu, perubahanmu.\n\nCollab & Tag: @mahir.bersuara\n#MBC2027 #SpeakUpStandOut`
      : `Hello, Teman Tutur! I'm ${genName || '[Full Name]'} (${handleFormatted}) ready to compete in Mahir Bersuara Competition 2027 — ${genTrack}! 🎙️✨\n\nSpeak Up, Stand Out!\n\nCollab & Tag: @mahir.bersuara\n#MBC2027 #SpeakUpStandOut`;

  const copyCaption = () => {
    navigator.clipboard.writeText(generatedCaption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentTrack = TRACKS[activeTrack];

  return (
    <div className="min-h-screen bg-[#400000] text-[#FFEEDA] relative overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#DBBD9E]/20 bg-[#400000]/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DBBD9E]/35 bg-[#4F1100]/70 text-xs font-semibold text-[#EAD9B5] hover:bg-[#6B1313] hover:text-[#FFEEDA] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.nav.home}</span>
            </a>
            <a href="/" aria-label="Mahir Bersuara Home">
              <BrandWordmark light={true} />
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-[#FFEEDA]/85">
            <a href="#tentang" className="hover:text-[#EAD9B5] transition">{t.nav.about}</a>
            <a href="#cabang" className="hover:text-[#EAD9B5] transition">{t.nav.tracks}</a>
            <a href="#timeline" className="hover:text-[#EAD9B5] transition">{t.nav.timeline}</a>
            <a href="#alur" className="hover:text-[#EAD9B5] transition">{t.nav.steps}</a>
            <a href="#tools" className="hover:text-[#EAD9B5] transition">{t.nav.tools}</a>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Language Switcher */}
            <div className="inline-flex items-center rounded-full bg-[#4F1100] border border-[#DBBD9E]/35 p-0.5 text-xs font-semibold">
              <button
                onClick={() => setLang('id')}
                className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                  lang === 'id' ? 'bg-[#FFEEDA] text-[#400000]' : 'text-[#FFEEDA]/75 hover:text-[#FFEEDA]'
                }`}
              >
                ID
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                  lang === 'en' ? 'bg-[#FFEEDA] text-[#400000]' : 'text-[#FFEEDA]/75 hover:text-[#FFEEDA]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setShowQrModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFEEDA] text-[#400000] font-semibold text-sm shadow-lg hover:bg-[#EAD9B5] transition cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.register}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-16 pb-24 sm:pt-24 sm:pb-32 px-4 sm:px-6 text-center overflow-hidden">
          <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[750px] h-[520px] rounded-full bg-[#6B1313]/50 blur-[130px]" />
          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#DBBD9E]/40 bg-[#4F1100]/70 text-[#EAD9B5] text-xs sm:text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="font-serif-display text-5xl sm:text-7xl font-bold tracking-tight text-[#FFEEDA] leading-[1.05]">
              <span className="italic font-normal text-[#EAD9B5]">Mahir Bersuara</span> <br />
              Competition 2027
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#FFEEDA]/85 max-w-2xl mx-auto leading-relaxed">
              {t.hero.desc}{' '}
              <strong className="text-[#EAD9B5]">{MBC_INFO.tagline}</strong>
            </p>

            <div className="mt-8 mb-10">
              <p className="text-xs uppercase tracking-widest text-[#DBBD9E] mb-3 flex items-center justify-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {t.hero.deadline}
              </p>
              <CountdownTimer labels={t.hero.timerLabels} />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setShowQrModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FFEEDA] text-[#400000] font-bold text-base shadow-xl hover:bg-[#EAD9B5] hover:scale-[1.02] transition cursor-pointer"
              >
                <QrCode className="w-5 h-5" />
                {t.hero.ctaQr}
              </button>
              <a
                href="#cabang"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#DBBD9E]/50 bg-[#4F1100]/60 text-[#FFEEDA] font-semibold text-base hover:bg-[#6B1313]/70 transition"
              >
                {t.hero.ctaTracks}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* TENTANG SECTION */}
        <section id="tentang" className="bg-[#FFEEDA] text-[#400000] py-20 px-4 sm:px-6 border-y border-[#DBBD9E]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[Users, ShieldCheck, Award].map((Icon, idx) => (
              <div key={idx} className="bg-[#FFEEDA] border border-[#DBBD9E] rounded-2xl p-6 shadow-sm">
                <Icon className="w-7 h-7 text-[#6B1313] mb-3" />
                <h3 className="font-serif-display text-2xl font-bold text-[#400000]">
                  {t.about[idx].title}
                </h3>
                <p className="text-sm text-[#4F1100]/85 mt-2 leading-relaxed">
                  {t.about[idx].desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CABANG LOMBA & RUBRIK */}
        <section id="cabang" className="bg-[#400000] text-[#FFEEDA] py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif-display italic text-4xl sm:text-5xl font-bold text-[#FFEEDA]">
                {t.tracks.heading}
              </h2>
              <p className="text-[#EAD9B5]/80 mt-2 text-sm sm:text-base">{t.tracks.sub}</p>

              <div className="inline-flex p-1.5 rounded-full bg-[#4F1100] border border-[#DBBD9E]/30 mt-6">
                <button
                  onClick={() => setActiveTrack('mc')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                    activeTrack === 'mc'
                      ? 'bg-[#FFEEDA] text-[#400000] shadow-md'
                      : 'text-[#FFEEDA]/80 hover:text-[#FFEEDA]'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  MC Semi Formal
                </button>
                <button
                  onClick={() => setActiveTrack('speech')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                    activeTrack === 'speech'
                      ? 'bg-[#FFEEDA] text-[#400000] shadow-md'
                      : 'text-[#FFEEDA]/80 hover:text-[#FFEEDA]'
                  }`}
                >
                  <MessageSquareQuote className="w-4 h-4" />
                  English Speech
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-[#4F1100]/75 border border-[#DBBD9E]/30 rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6B1313] text-[#EAD9B5] border border-[#DBBD9E]/35">
                    {currentTrack.badge}
                  </span>
                </div>
                <h3 className="font-serif-display italic text-3xl sm:text-4xl font-bold text-[#FFEEDA]">
                  {currentTrack.title}
                </h3>
                <p className="text-[#FFEEDA]/85 mt-2">{currentTrack.subtitle}</p>

                {currentTrack.theme && (
                  <div className="mt-5 p-4 rounded-2xl bg-[#400000]/80 border border-[#DBBD9E]/35">
                    <div className="text-xs uppercase tracking-wider text-[#DBBD9E] font-semibold">
                      {t.tracks.themeLabel}
                    </div>
                    <div className="font-serif-display italic text-xl sm:text-2xl text-[#FFEEDA] mt-1">
                      {currentTrack.theme}
                    </div>
                  </div>
                )}

                <p className="mt-5 text-sm text-[#FFEEDA]/85 leading-relaxed">
                  {currentTrack.highlight}
                </p>

                {currentTrack.angles && (
                  <div className="mt-6">
                    <div className="text-xs uppercase tracking-wider text-[#DBBD9E] font-semibold mb-3">
                      {t.tracks.anglesLabel}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentTrack.angles.map((angle) => (
                        <div
                          key={angle.title}
                          className="p-3.5 rounded-xl bg-[#400000]/75 border border-[#DBBD9E]/25"
                        >
                          <div className="font-semibold text-sm text-[#EAD9B5]">{angle.title}</div>
                          <div className="text-xs text-[#FFEEDA]/75 mt-1">{angle.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentTrack.note && (
                  <div className="mt-6 p-4 rounded-2xl bg-[#400000]/70 border border-[#DBBD9E]/25 text-xs sm:text-sm text-[#EAD9B5]/90">
                    {currentTrack.note}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 bg-[#4F1100]/75 border border-[#DBBD9E]/30 rounded-3xl p-6 sm:p-8">
                <h4 className="font-serif-display italic text-2xl font-bold text-[#FFEEDA] mb-1">
                  {t.tracks.rubricTitle}
                </h4>
                <p className="text-xs text-[#DBBD9E] mb-6">{t.tracks.rubricNote}</p>

                <div className="space-y-4">
                  {currentTrack.rubric.map((item) => (
                    <div key={item.aspect}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-[#FFEEDA]/90">{item.aspect}</span>
                        <span className="font-bold text-[#EAD9B5]">{item.weight}%</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-[#400000] overflow-hidden border border-[#DBBD9E]/25">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#DBBD9E] to-[#FFEEDA] transition-all duration-500"
                          style={{ width: `${item.weight}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section id="timeline" className="bg-[#FFEEDA] text-[#400000] py-24 px-4 sm:px-6 border-y border-[#DBBD9E]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif-display italic text-4xl sm:text-5xl font-bold text-[#400000]">
                {t.timeline.heading}
              </h2>
            </div>
            <div className="space-y-4">
              {TIMELINE.map((item) => (
                <div
                  key={item.phase}
                  className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between p-6 rounded-2xl bg-[#FFEEDA] border border-[#DBBD9E] shadow-sm"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6B1313]">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.phase} • {item.date}
                    </div>
                    <h3 className="font-serif-display text-2xl font-bold text-[#400000] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4F1100]/80 mt-1 max-w-2xl">{item.desc}</p>
                  </div>
                  <span
                    className={`self-start sm:self-center shrink-0 px-3.5 py-1 rounded-full text-xs font-semibold ${
                      item.status === 'active'
                        ? 'bg-[#400000] text-[#FFEEDA]'
                        : 'bg-[#DBBD9E]/40 text-[#400000] border border-[#DBBD9E]'
                    }`}
                  >
                    {item.status === 'active' ? t.timeline.active : t.timeline.upcoming}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ALUR PENDAFTARAN & KETENTUAN VIDEO */}
        <section id="alur" className="bg-[#400000] text-[#FFEEDA] py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#4F1100]/75 border border-[#DBBD9E]/30 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-serif-display italic text-3xl font-bold text-[#FFEEDA]">
                    {t.steps.heading}
                  </h2>
                  <p className="text-xs text-[#EAD9B5]/80 mt-1">{t.steps.sub}</p>
                </div>
                <span className="text-sm font-bold text-[#EAD9B5]">
                  {checkedSteps.length}/{REGISTRATION_STEPS.length}
                </span>
              </div>

              <div className="space-y-3">
                {REGISTRATION_STEPS.map((item) => {
                  const done = checkedSteps.includes(item.step);
                  return (
                    <button
                      key={item.step}
                      onClick={() => toggleStep(item.step)}
                      className={`w-full text-left p-4 rounded-2xl border transition flex gap-3.5 items-start cursor-pointer ${
                        done
                          ? 'bg-[#6B1313]/80 border-[#EAD9B5]/70'
                          : 'bg-[#400000]/70 border-[#DBBD9E]/25 hover:border-[#DBBD9E]/50'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          done ? 'text-[#EAD9B5]' : 'text-[#FFEEDA]/40'
                        }`}
                      />
                      <div>
                        <div className="font-semibold text-sm text-[#FFEEDA]">
                          {item.step}. {item.title}
                        </div>
                        <div className="text-xs text-[#FFEEDA]/75 mt-1">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#4F1100]/75 border border-[#DBBD9E]/30 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <Video className="w-6 h-6 text-[#EAD9B5]" />
                <h2 className="font-serif-display italic text-3xl font-bold text-[#FFEEDA]">
                  {t.steps.videoHeading}
                </h2>
              </div>
              <ul className="space-y-3.5">
                {VIDEO_RULES.map((rule, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-[#FFEEDA]/90 leading-relaxed">
                    <span className="w-6 h-6 rounded-full bg-[#6B1313] border border-[#DBBD9E]/40 text-[#EAD9B5] text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SMART REELS CAPTION GENERATOR */}
        <section id="tools" className="bg-[#FFEEDA] text-[#400000] py-24 px-4 sm:px-6 border-t border-[#DBBD9E]">
          <div className="max-w-4xl mx-auto bg-[#FFEEDA] border-2 border-[#DBBD9E] rounded-3xl p-6 sm:p-10 shadow-xl">
            <div className="text-center mb-8">
              <span className="text-xs uppercase tracking-widest text-[#6B1313] font-semibold">
                {t.tools.badge}
              </span>
              <h2 className="font-serif-display italic text-3xl sm:text-4xl font-bold text-[#400000] mt-1">
                {t.tools.heading}
              </h2>
              <p className="text-sm text-[#4F1100]/80 mt-2">{t.tools.sub}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <input
                type="text"
                placeholder={t.tools.namePlaceholder}
                value={genName}
                onChange={(e) => setGenName(e.target.value)}
                className="px-4 py-3 rounded-xl bg-white border border-[#DBBD9E] text-sm text-[#400000] placeholder:text-[#4F1100]/45 focus:outline-none focus:border-[#6B1313]"
              />
              <input
                type="text"
                placeholder={t.tools.handlePlaceholder}
                value={genHandle}
                onChange={(e) => setGenHandle(e.target.value)}
                className="px-4 py-3 rounded-xl bg-white border border-[#DBBD9E] text-sm text-[#400000] placeholder:text-[#4F1100]/45 focus:outline-none focus:border-[#6B1313]"
              />
              <select
                value={genTrack}
                onChange={(e) => setGenTrack(e.target.value)}
                className="px-4 py-3 rounded-xl bg-white border border-[#DBBD9E] text-sm text-[#400000] focus:outline-none focus:border-[#6B1313]"
              >
                <option value="MC Semi Formal">MC Semi Formal</option>
                <option value="English Speech">English Speech</option>
              </select>
            </div>

            <div className="relative p-5 rounded-2xl bg-[#400000] text-[#FFEEDA]">
              <pre className="whitespace-pre-wrap font-sans text-sm text-[#FFEEDA]/95 leading-relaxed">
                {generatedCaption}
              </pre>
              <button
                onClick={copyCaption}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFEEDA] hover:bg-[#EAD9B5] text-[#400000] text-xs font-semibold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? t.tools.copied : t.tools.copy}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#DBBD9E]/20 bg-[#400000] py-12 px-4 sm:px-6 text-center">
        <BrandWordmark light={true} />
        <p className="text-sm text-[#EAD9B5]/85 mt-3 italic">{MBC_INFO.closingTagline}</p>
        <div className="mt-5 flex justify-center">
          <a
            href={MBC_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#DBBD9E]/40 bg-[#4F1100] text-sm text-[#FFEEDA] hover:bg-[#6B1313] transition"
          >
            <Instagram className="w-4 h-4" />
            {t.footer.dm}
          </a>
        </div>
        <p className="text-xs text-[#DBBD9E]/60 mt-8">
          © 2027 Mahir Bersuara Competition (MBC). All rights reserved.
        </p>
      </footer>

      {/* QR Registration Modal */}
      {showQrModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setShowQrModal(false)}
        >
          <div
            className="relative max-w-sm w-full bg-[#400000] border border-[#DBBD9E]/45 rounded-3xl p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-[#4F1100] text-[#FFEEDA]/80 hover:text-[#FFEEDA] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif-display italic text-2xl font-bold text-[#FFEEDA]">
              {t.modal.title}
            </h3>
            <p className="text-xs text-[#EAD9B5]/80 mt-1 mb-5">{t.modal.sub}</p>
            <div className="bg-white p-4 rounded-2xl inline-block shadow-inner">
              <img
                src="/mbc-2027/qr-pendaftaran.png"
                alt="QR Code Pendaftaran MBC 2027"
                className="w-56 h-56 object-contain"
              />
            </div>
            <p className="text-xs text-[#EAD9B5] mt-4">{t.modal.help}</p>
          </div>
        </div>
      )}
    </div>
  );
}
