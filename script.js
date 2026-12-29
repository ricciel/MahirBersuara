/* =========================================================
   MAHIR BERSUARA — INTERACTIVITY & BILINGUAL (ID / EN)
   - Sticky navbar + scroll progress bar
   - Language switcher (Bahasa Indonesia / English) persisted in localStorage
   - Mobile menu drawer
   - Scroll reveal observer (with safe fallback)
   - Behind The Mic filter pills
   - Interactive tips carousel + swipe + keys
   - 15-second breathing warm-up timer
   - QnA accordion
   - Modal system (Guidebook, Bootcamp, #SpeakForImpact, Speakers, Join Poster)
   - Copy community link toast
========================================================= */

(() => {
  "use strict";

  /* -------------------------------------------------------
     0. Bilingual Dictionary (ID default + EN)
  ------------------------------------------------------- */
  const i18n = {
    id: {
      "nav.mbc": "MBC 2027",
      "nav.ambassador": "Ambassador",
      "nav.about": "Tentang",
      "nav.programs": "Program",
      "nav.btm": "Behind The Mic",
      "nav.tips": "Tips Gugup",
      "nav.faq": "QnA",
      "nav.join": "Daftar MBC 2027",
      "mobile.mbc": "MBC 2027 (Utama)",
      "mobile.ambassador": "Brand Ambassador",
      "mobile.about": "Tentang Kami",
      "mobile.programs": "Program Lainnya",
      "mobile.btm": "Behind The Mic",
      "mobile.tips": "Tips Lawan Gugup",
      "mobile.feed": "Highlight Feed",
      "mobile.faq": "QnA Teman Tutur",
      "mobile.join": "Buka Portal MBC 2027 →",
      "hero.eyebrow": "Waktunya kamu",
      "hero.subtitle": "A beginner friendly public speaking community — <em>providing a healthy room for you</em> untuk latihan bicara tanpa takut dihakimi, bareng ribuan <strong>Teman Tutur</strong> di seluruh Indonesia.",
      "hero.ctaPrimary": "Portal MBC 2027",
      "hero.ctaSecondary": "Brand Ambassador Batch 1",
      "hero.waHint": "Mau gabung komunitas dulu?",
      "hero.waLink": "Masuk Grup WhatsApp Gratis ↗",
      "hero.stat1": "Followers Instagram",
      "hero.stat2": "Alumni SUARA Bootcamp",
      "hero.stat3": "Beginner Friendly",
      "flagship.kicker": "Prioritas Utama 2027",
      "flagship.title": "Kompetisi &amp; <em>Brand Ambassador.</em>",
      "flagship.desc": "Dua gerbang utama Mahir Bersuara sekarang: tampil di panggung nasional MBC 2027 atau jadi penggerak ruang aman lewat Brand / Student Ambassador Batch 1.",
      "mbc.pill1": "Event Utama · Nasional",
      "mbc.pill2": "Usia 13–22 Thn · Rp25.000",
      "mbc.lead": "<strong>Speak Up, Stand Out!</strong> — Kompetisi public speaking nasional format hybrid untuk pelajar (min. SMP) dan umum. Batas pengumpulan karya: <strong>28 Februari 2027 • 23:59 WIB</strong>.",
      "mbc.cdDays": "Hari",
      "mbc.cdHours": "Jam",
      "mbc.cdMins": "Menit",
      "mbc.cdSecs": "Detik",
      "mbc.t1Desc": "Penguasaan naskah, artikulasi & interaksi hangat",
      "mbc.t2Desc": "“Indonesia Is Not Healthy Yet: Speak Up, Heal the Nation”",
      "mbc.ctaPortal": "Buka Portal MBC 2027 →",
      "mbc.ctaQr": "Scan QR Pendaftaran",
      "mbc.qrTitle": "Scan Daftar MBC 2027",
      "mbc.qrSub": "15 Jan – 28 Feb 2027 · Hybrid Awarding",
      "mbc.qrPortalLink": "Lihat Rubrik & Caption Generator →",
      "about.title": "Ruang aman buat suara yang <em>lagi belajar berani.</em>",
      "about.desc": "Banyak orang punya ide bagus, tapi ketahan rasa gugup. Mahir Bersuara hadir buat pelajar, mahasiswa, dan pemula yang pengen mulai ngomong dari nol bareng circle yang suportif.",
      "about.quoteCaption": "Karena setiap kata punya dampak — kita belajar bukan sekadar keras bicara, tapi berbicara dengan sadar, jujur, dan bermakna.",
      "about.quoteFoot": "Ruang Belajar · Teman Tutur",
      "about.teamTitle": "Tim di Balik Ruang Aman",
      "about.p1Title": "Beginner <em>Friendly</em>",
      "about.p1Body": "Nggak harus jago dulu buat mulai. Dari yang masih gemetaran pegang mic sampai calon MC panggung — semua mulai dari sini.",
      "about.p2Title": "Healthy <em>Room</em>",
      "about.p2Body": "Komunitas bebas judgment. Setiap kesalahan dianggap bagian dari proses tumbuh, bukan bahan buat ditertawakan.",
      "about.p3Title": "Praktik <em>Nyata</em>",
      "about.p3Body": "Lewat bootcamp, school outreach, sampai reel kolaborasi, kamu nggak cuma denger teori — tapi beneran turun latihan.",
      "about.p4Title": "Teman <em>Tutur</em>",
      "about.p4Body": "Bertemu ratusan pelajar, mahasiswa, dan pembicara muda dari berbagai kota & kampus buat saling dukung bertumbuh.",
      "program.kicker": "Program Komunitas Lainnya",
      "program.title": "Bootcamp &amp; <em>aksi nyata.</em>",
      "program.desc": "Selain MBC 2027 dan Brand Ambassador, kenali sesi belajar intensif bareng mentor dan workshop langsung ke sekolah-sekolah.",
      "program.saPill1": "Brand Ambassador · Batch 1",
      "program.saPill2": "100% Gratis",
      "program.saTitle": "Brand &amp; Student <em>Ambassador</em>",
      "program.saLead": "<em>“gw buka student ambassador nih prikitiww!”</em> — Kesempatan buat kamu yang pengen jadi wajah sekaligus penggerak ruang aman public speaking di kampus &amp; sekolahmu periode <strong>Januari – Maret 2027</strong>.",
      "program.tl1Date": "19 Des 2026",
      "program.tl1Label": "Open Registration",
      "program.tl2Date": "6 Jan 2027",
      "program.tl2Label": "Penutupan Seleksi",
      "program.tl3Date": "Jan – Mar 2027",
      "program.tl3Label": "Masa Bakti Batch 1",
      "program.saBtn1": "Buka Detail & Guidebook",
      "program.saBtn2": "Daftar Sekarang ↗",
      "program.gcPeriod": "Batch 1 | Januari – Maret 2027",
      "program.sbDesc": "Bootcamp dua hari — <strong>Day 1 (Material Session)</strong> &amp; <strong>Day 2 (Practice Session)</strong> — khusus pemula yang diikuti <strong>300+ Teman Tutur</strong> bersama partner komunitas pilihan.",
      "program.sbStat": "300+ Teman Tutur",
      "program.sbBtn": "Lihat Ringkasan →",
      "program.sfiSub": "Workshop · Kolaborasi Sekolah",
      "program.sfiDesc": "Program kunjungan &amp; workshop komunikasi untuk pelajar SMA/SMK. Tonton langsung keseruan episode perdana bareng siswa kelas 12 di <strong>SMK Bakti Idhata</strong> Jakarta!",
      "program.sfiBtn": "Ajak Kolaborasi →",
      "btm.desc": "<strong>Vol. 02: Celebrating Women Who Inspire Through Their Voices</strong> — mengenal para MC, pembicara, dan kreator muda yang membangun kepercayaan diri dari panggung ke panggung.",
      "btm.filterAll": "Semua",
      "btm.viewHighlight": "Lihat Highlight →",
      "btm.viewStory": "Lihat Cerita →",
      "btm.note": "Klik poster mana pun di atas untuk melihat detail peran dan kutipan inspiratif dari tiap speaker ✨",
      "tips.kicker": "Carousel Edukasi",
      "tips.title": "Ngomong masih <em>Gugup?</em>",
      "tips.desc": "Lo bakal jago ngomong kalau <strong>KONSISTEN</strong> ngelakuin 5 kebiasaan kecil ini. Geser kartu di samping buat mulai pemanasan hari ini!",
      "tips.timerLabel": "Latihan Napas 15 Detik",
      "tips.timerIdle": "Tarik napas pelan sebelum mulai bicara biar suara stabil.",
      "tips.timerStart": "Mulai Latihan Napas",
      "tips.timerReset": "Reset Timer",
      "tips.timerRepeat": "Ulangi Latihan",
      "tips.timerInhale": "Tarik napas lewat hidung (4 detik)...",
      "tips.timerHold": "Tahan sebentar dengan bahu rileks (4 detik)...",
      "tips.timerExhale": "Hembuskan perlahan lewat mulut (7 detik)...",
      "tips.timerDone": "Mantap! Suaramu lebih siap buat mulai bicara ✨",
      "tips.s1Kicker": "Kebiasaan 01",
      "tips.s1Title": "Mulai dari <em>30 detik</em> suara sendiri.",
      "tips.s1Body": "Rekam cerita keseharianmu lewat voice note 30 detik setiap hari. Nggak perlu sempurna — biasain telingamu nyaman mendengar suaramu sendiri tanpa panik.",
      "tips.s1Action": "🎯 Misi hari ini: Rekam 1 cerita seru tentang pagimu!",
      "tips.s2Kicker": "Kebiasaan 02",
      "tips.s2Title": "Tahan <em>jeda</em>, bukan ngebut.",
      "tips.s2Body": "Gugup sering bikin tempo bicara melesat cepat. Tarik napas satu detik di tiap akhir kalimat — jeda singkat justru bikin kamu terdengar lebih tenang dan berwibawa.",
      "tips.s2Action": "🎯 Misi hari ini: Ucapkan 1 paragraf dengan jeda 2 detik tiap titik.",
      "tips.s3Kicker": "Kebiasaan 03",
      "tips.s3Title": "Ganti kata <em>pengisi</em> jadi diam.",
      "tips.s3Body": "Saat bingung mau bilang apa, daripada menyelipkan “eee...” atau “hmm...”, tutup mulut sebentar dan senyum tipis. Audiens tetap mengira kamu sedang berpikir strategis.",
      "tips.s3Action": "🎯 Misi hari ini: Hitung berapa kali kamu bilang “eee” saat bercerita.",
      "tips.s4Kicker": "Kebiasaan 04",
      "tips.s4Title": "Fokus ke <em>1 wajah ramah.</em>",
      "tips.s4Body": "Kalau grogi lihat satu ruangan penuh, cari 1–2 orang yang mengangguk atau tersenyum. Bicara seolah lagi ngobrol santai bareng teman dekat, lalu pindahkan pandangan perlahan.",
      "tips.s4Action": "🎯 Misi hari ini: Latih kontak mata 3 detik saat ngobrol sama teman.",
      "tips.s5Kicker": "Kebiasaan 05",
      "tips.s5Title": "Latihan di <em>ruang aman.</em>",
      "tips.s5Body": "Kepercayaan diri nggak turun dari langit — dia tumbuh dari pengulangan di lingkungan yang mendukung. Gabung bareng Teman Tutur biar kamu nggak berjuang sendirian.",
      "tips.s5Action": "🎯 Misi hari ini: Sapa 1 teman baru di grup WhatsApp Mahir Bersuara!",
      "feed.title": "Ritme feed <em>kami.</em>",
      "feed.cta": "Kunjungi Instagram ↗",
      "feed.gbPeriod": "Batch 1 | Januari – Maret 2027",
      "feed.sbCount": "300+ Peserta ↗",
      "feed.waLabel": "Grup WhatsApp",
      "feed.waCta": "Gabung Gratis ↗",
      "feed.partners": "Pernah berkolaborasi & didukung oleh",
      "faq.title": "Pertanyaan yang sering <em>masuk.</em>",
      "faq.desc": "Masih ragu mau gabung karena introvert atau belum pernah jadi pembicara? Cek jawaban singkat ini dulu.",
      "faq.stickerBody": "Yuk teman-teman kalau ada pertanyaan terkait komunitas atau Ambassador!",
      "faq.stickerInput": "Tanya lewat DM IG atau grup WA...",
      "faq.q1": "Aku introvert banget & masih gugup, boleh ikut?",
      "faq.a1": "Boleh banget! Justru itu alasan Mahir Bersuara dibuat. Ini adalah ruang aman khusus pemula — kamu nggak wajib langsung jago, cukup bawa niat buat mencoba pelan-pelan.",
      "faq.q2": "Apakah gabung komunitas & Student Ambassador berbayar?",
      "faq.a2": "Gabung grup WhatsApp komunitas Mahir Bersuara maupun pendaftaran Student Ambassador Batch 1 itu <strong>100% gratis</strong>.",
      "faq.q3": "Gimana cara daftar Student Ambassador Batch 1?",
      "faq.a3": "Cukup baca ketentuannya di guidebook resmi lalu isi formulir pendaftaran selama periode 19 Des 2026 – 6 Jan 2027. Tombol akses langsungnya ada di bagian Program Utama web ini.",
      "faq.q4": "Sekolah atau organisasiku mau ajak #SpeakForImpact, bisa?",
      "faq.a4": 'Bisa banget! Kami terbuka untuk kolaborasi workshop, seminar, maupun konten edukasi bersama sekolah, kampus, atau komunitas lain lewat email <a href="mailto:mahirbersuara@gmail.com" class="inline-gold-link">mahirbersuara@gmail.com</a> atau DM Instagram <code>@mahir.bersuara</code>.',
      "join.title": "Siap tumbuh bareng <em>Teman Tutur?</em>",
      "join.desc": "Masuk ke grup WhatsApp komunitas Mahir Bersuara untuk dapet info sesi latihan, bootcamp, dan peluang kolaborasi lebih awal.",
      "join.ctaPrimary": "Masuk Grup WhatsApp →",
      "join.ctaEmail": "Email Kolaborasi",
      "join.ctaCopy": "Salin Link WA",
      "join.emailLabel": "Email resmi:",
      "join.qrCaption": "Scan langsung pakai kamera / WhatsApp",
      "join.qrPoster": "Lihat Poster Resmi →",
      "join.copied": "Tautan grup WhatsApp berhasil disalin! ✨",
      "join.copyManual": "Salin manual:",
      "footer.navHeading": "Navigasi",
      "footer.mbc": "Portal MBC 2027",
      "footer.ambassador": "Brand Ambassador Batch 1",
      "footer.connectHeading": "Terhubung",
      "footer.wa": "Grup WhatsApp Komunitas",
      "footer.gb": "Guidebook SA Batch 1",
      "footer.reg": "Daftar SA Batch 1",
      "meta.desc": "A beginner friendly public speaking community — providing a healthy room for you! Waktunya kamu #MahirBersuara."
    },
    en: {
      "nav.mbc": "MBC 2027",
      "nav.ambassador": "Ambassador",
      "nav.about": "About",
      "nav.programs": "Programs",
      "nav.btm": "Behind The Mic",
      "nav.tips": "Speaking Tips",
      "nav.faq": "FAQ",
      "nav.join": "Join MBC 2027",
      "mobile.mbc": "MBC 2027 (Main Event)",
      "mobile.ambassador": "Brand Ambassador",
      "mobile.about": "About Us",
      "mobile.programs": "More Programs",
      "mobile.btm": "Behind The Mic",
      "mobile.tips": "Overcome Stage Fright",
      "mobile.feed": "Instagram Highlights",
      "mobile.faq": "Community FAQ",
      "mobile.join": "Open MBC 2027 Portal →",
      "hero.eyebrow": "It's your time to",
      "hero.subtitle": "A beginner-friendly public speaking community — <em>providing a healthy room for you</em> to practice speaking without fear of judgment, alongside thousands of <strong>Teman Tutur</strong> across Indonesia.",
      "hero.ctaPrimary": "MBC 2027 Portal",
      "hero.ctaSecondary": "Brand Ambassador Batch 1",
      "hero.waHint": "Want to join the community first?",
      "hero.waLink": "Join Free WhatsApp Group ↗",
      "hero.stat1": "Instagram Followers",
      "hero.stat2": "SUARA Bootcamp Alumni",
      "hero.stat3": "Beginner Friendly",
      "flagship.kicker": "2027 Top Priorities",
      "flagship.title": "Competition &amp; <em>Brand Ambassador.</em>",
      "flagship.desc": "Two flagship doorways at Mahir Bersuara right now: step onto the national MBC 2027 stage or champion safe speaking spaces as a Brand / Student Ambassador Batch 1.",
      "mbc.pill1": "Main Event · National",
      "mbc.pill2": "Ages 13–22 · Rp25,000",
      "mbc.lead": "<strong>Speak Up, Stand Out!</strong> — A hybrid national public speaking competition for students (min. Junior High) and youth. Submission deadline: <strong>February 28, 2027 • 23:59 WIB</strong>.",
      "mbc.cdDays": "Days",
      "mbc.cdHours": "Hours",
      "mbc.cdMins": "Minutes",
      "mbc.cdSecs": "Seconds",
      "mbc.t1Desc": "Script mastery, articulation & warm interaction",
      "mbc.t2Desc": "“Indonesia Is Not Healthy Yet: Speak Up, Heal the Nation”",
      "mbc.ctaPortal": "Open MBC 2027 Portal →",
      "mbc.ctaQr": "Scan Registration QR",
      "mbc.qrTitle": "Scan to Join MBC 2027",
      "mbc.qrSub": "Jan 15 – Feb 28, 2027 · Hybrid Awarding",
      "mbc.qrPortalLink": "View Rubric & Caption Generator →",
      "about.title": "A safe room for voices <em>learning to be brave.</em>",
      "about.desc": "Many people have great ideas held back by nervousness. Mahir Bersuara welcomes students and beginners who want to start speaking from zero inside a supportive circle.",
      "about.quoteCaption": "Because every word leaves an impact — we learn not simply to speak louder, but to speak consciously, honestly, and meaningfully.",
      "about.quoteFoot": "Learning Space · Teman Tutur",
      "about.teamTitle": "The Team Behind the Safe Room",
      "about.p1Title": "Beginner <em>Friendly</em>",
      "about.p1Body": "You don't need to be great to start. From trembling on your first mic to aspiring stage MCs — everyone starts here.",
      "about.p2Title": "Healthy <em>Room</em>",
      "about.p2Body": "A judgment-free community. Every slip is treated as part of growth, never something to be laughed at.",
      "about.p3Title": "Real <em>Practice</em>",
      "about.p3Body": "Through bootcamps, school outreach, and collab reels, you don't just hear theory — you actually step up and practice.",
      "about.p4Title": "Teman <em>Tutur</em>",
      "about.p4Body": "Meet hundreds of students and young speakers from cities and campuses nationwide, growing together.",
      "program.kicker": "More Community Programs",
      "program.title": "Bootcamps &amp; <em>real action.</em>",
      "program.desc": "Beyond MBC 2027 and Brand Ambassador, explore our mentor-led intensive bootcamp and live high school outreach workshops.",
      "program.saPill1": "Brand Ambassador · Batch 1",
      "program.saPill2": "100% Free",
      "program.saTitle": "Brand &amp; Student <em>Ambassador</em>",
      "program.saLead": "<em>“We're opening Student Ambassador applications!”</em> — Your chance to become the voice and advocate of safe public speaking spaces at your school or campus for <strong>January – March 2027</strong>.",
      "program.tl1Date": "Dec 19, 2026",
      "program.tl1Label": "Open Registration",
      "program.tl2Date": "Jan 6, 2027",
      "program.tl2Label": "Selection Closes",
      "program.tl3Date": "Jan – Mar 2027",
      "program.tl3Label": "Batch 1 Tenure",
      "program.saBtn1": "View Details & Guidebook",
      "program.saBtn2": "Register Now ↗",
      "program.gcPeriod": "Batch 1 | January – March 2027",
      "program.sbDesc": "A two-day beginner-friendly bootcamp — <strong>Day 1 (Material Session)</strong> &amp; <strong>Day 2 (Practice Session)</strong> — attended by <strong>300+ Teman Tutur</strong> alongside community partners.",
      "program.sbStat": "300+ Participants",
      "program.sbBtn": "View Recap →",
      "program.sfiSub": "Workshop · School Outreach",
      "program.sfiDesc": "School visits and communication workshops for high school students. Watch highlights from Episode 1 with 12th graders at <strong>SMK Bakti Idhata</strong> Jakarta!",
      "program.sfiBtn": "Partner With Us →",
      "btm.desc": "<strong>Vol. 02: Celebrating Women Who Inspire Through Their Voices</strong> — meet the MCs, speakers, and young creators building confidence from stage to stage.",
      "btm.filterAll": "All",
      "btm.viewHighlight": "View Highlight →",
      "btm.viewStory": "Read Story →",
      "btm.note": "Click any poster above to read each speaker's role and inspiring quote ✨",
      "tips.kicker": "Educational Carousel",
      "tips.title": "Still Nervous <em>to Speak?</em>",
      "tips.desc": "You'll build real confidence when you <strong>CONSISTENTLY</strong> practice these 5 small habits. Swipe the card to start warming up today!",
      "tips.timerLabel": "15-Second Breathing Drill",
      "tips.timerIdle": "Take a slow breath before speaking so your voice stays steady.",
      "tips.timerStart": "Start Breathing Drill",
      "tips.timerReset": "Reset Timer",
      "tips.timerRepeat": "Practice Again",
      "tips.timerInhale": "Inhale slowly through your nose (4 seconds)...",
      "tips.timerHold": "Hold gently with relaxed shoulders (4 seconds)...",
      "tips.timerExhale": "Exhale slowly through your mouth (7 seconds)...",
      "tips.timerDone": "Great job! Your voice is ready to speak ✨",
      "tips.s1Kicker": "Habit 01",
      "tips.s1Title": "Start with <em>30 seconds</em> of your voice.",
      "tips.s1Body": "Record a 30-second voice note about your day. It doesn't need to be perfect — train your ear to feel comfortable hearing your own voice without panic.",
      "tips.s1Action": "🎯 Today's mission: Record one fun story about your morning!",
      "tips.s2Kicker": "Habit 02",
      "tips.s2Title": "Hold the <em>pause</em>, don't rush.",
      "tips.s2Body": "Nervousness speeds up your delivery. Breathe for a beat at the end of each sentence — a short pause makes you sound calmer and more composed.",
      "tips.s2Action": "🎯 Today's mission: Read one paragraph with a 2-second pause at every period.",
      "tips.s3Kicker": "Habit 03",
      "tips.s3Title": "Trade <em>filler words</em> for silence.",
      "tips.s3Body": "When you lose your train of thought, instead of saying “uh...” or “um...”, pause briefly with a light smile. Your audience will assume you're thinking strategically.",
      "tips.s3Action": "🎯 Today's mission: Count how many times you say “uh” while telling a story.",
      "tips.s4Kicker": "Habit 04",
      "tips.s4Title": "Anchor on <em>1 friendly face.</em>",
      "tips.s4Body": "If a full room feels overwhelming, find 1–2 people who nod or smile. Speak as if you're chatting with a close friend, then slowly shift your gaze.",
      "tips.s4Action": "🎯 Today's mission: Practice 3-second eye contact during a casual chat.",
      "tips.s5Kicker": "Habit 05",
      "tips.s5Title": "Practice inside a <em>safe room.</em>",
      "tips.s5Body": "Confidence doesn't fall from the sky — it grows through repetition in a supportive space. Practice with Teman Tutur so you never have to do it alone.",
      "tips.s5Action": "🎯 Today's mission: Say hi to one new friend in the Mahir Bersuara WhatsApp group!",
      "feed.title": "Our Instagram <em>rhythm.</em>",
      "feed.cta": "Visit Instagram ↗",
      "feed.gbPeriod": "Batch 1 | January – March 2027",
      "feed.sbCount": "300+ Alumni ↗",
      "feed.waLabel": "WhatsApp Group",
      "feed.waCta": "Join Free ↗",
      "feed.partners": "Collaborated with & supported by",
      "faq.title": "Frequently asked <em>questions.</em>",
      "faq.desc": "Still hesitant because you're introverted or have never spoken on stage? Read these quick answers first.",
      "faq.stickerBody": "Drop any questions you have about the community or Student Ambassador program!",
      "faq.stickerInput": "Ask via IG DM or WhatsApp group...",
      "faq.q1": "I'm really introverted & nervous — can I still join?",
      "faq.a1": "Absolutely! That's the exact reason Mahir Bersuara exists. This is a safe room built for beginners — you don't need to be confident yet, just willing to try step by step.",
      "faq.q2": "Does joining the community or Student Ambassador cost anything?",
      "faq.a2": "Joining the Mahir Bersuara WhatsApp community and applying for Student Ambassador Batch 1 are both <strong>100% free</strong>.",
      "faq.q3": "How do I apply for Student Ambassador Batch 1?",
      "faq.a3": "Simply read the official guidebook and submit the registration form between Dec 19, 2026 and Jan 6, 2027. Direct links are right in the Programs section above.",
      "faq.q4": "Can my school or organization invite #SpeakForImpact?",
      "faq.a4": 'Yes! We welcome workshop, seminar, and educational content collaborations with schools, universities, and youth communities via <a href="mailto:mahirbersuara@gmail.com" class="inline-gold-link">mahirbersuara@gmail.com</a> or Instagram DM <code>@mahir.bersuara</code>.',
      "join.title": "Ready to grow with <em>Teman Tutur?</em>",
      "join.desc": "Join the Mahir Bersuara WhatsApp community to get early access to practice sessions, bootcamps, and collaboration opportunities.",
      "join.ctaPrimary": "Join WhatsApp Group →",
      "join.ctaEmail": "Collaboration Email",
      "join.ctaCopy": "Copy WA Link",
      "join.emailLabel": "Official email:",
      "join.qrCaption": "Scan directly with your camera / WhatsApp",
      "join.qrPoster": "View Official Poster →",
      "join.copied": "WhatsApp community link copied! ✨",
      "join.copyManual": "Copy manually:",
      "footer.navHeading": "Navigate",
      "footer.mbc": "MBC 2027 Portal",
      "footer.ambassador": "Brand Ambassador Batch 1",
      "footer.connectHeading": "Connect",
      "footer.wa": "WhatsApp Community Group",
      "footer.gb": "SA Batch 1 Guidebook",
      "footer.reg": "Apply for SA Batch 1",
      "meta.desc": "A beginner-friendly public speaking community — providing a healthy room for you! Time to speak with confidence with #MahirBersuara."
    }
  };

  const modalDataByLang = {
    id: {
      ambassadorModal: `
        <span class="modal-kicker">Program Flagship · Batch 1</span>
        <h3 class="modal-title" id="modalTitle">Student Ambassador <em>Guidebook</em></h3>
        <div class="modal-body">
          <p>Program duta komunitas periode <strong>Januari – Maret 2027</strong> untuk pelajar dan mahasiswa yang ingin bertumbuh sekaligus mengajak lingkungan sekitarnya berani bersuara.</p>
          <ul class="modal-list">
            <li><strong>Timeline Seleksi:</strong> 19 Desember 2026 – 6 Januari 2027</li>
            <li><strong>Biaya:</strong> 100% gratis &amp; ramah pemula (beginner friendly)</li>
            <li><strong>Fokus Peran:</strong> Kampanye konten, penggerak diskusi, dan perwakilan ruang aman di sekolah/kampus</li>
            <li><strong>Benefit:</strong> Relasi nasional Teman Tutur, mentoring eksklusif, dan portofolio komunitas</li>
          </ul>
          <p>Pastikan baca seluruh ketentuan resmi di guidebook sebelum mengirim pendaftaran ya!</p>
        </div>
        <div class="modal-actions">
          <a href="https://bit.ly/PendaftaranSAMahirBersuara" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Form Pendaftaran ↗</a>
          <a href="https://bit.ly/GuidebookSAMahirBersuara" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-cream">Baca Guidebook ↗</a>
        </div>
      `,
      bootcampModal: `
        <span class="modal-kicker">2-Day Intensive · Speak · Unite · Amplify · Rise · Act</span>
        <h3 class="modal-title" id="modalTitle">SUARA <em>Bootcamp</em></h3>
        <div class="modal-media-box">
          <img src="assets/suara-bootcamp-300.jpg" alt="SUARA Bootcamp Thank You 300+ Teman Tutur" />
        </div>
        <div class="modal-body">
          <p>Program intensif dua hari yang telah mempertemukan lebih dari <strong>300+ Teman Tutur</strong> dalam satu ruang belajar hangat dan aplikatif.</p>
          <ul class="modal-list">
            <li><strong>Day 1 (Material Session):</strong> Fondasi mindset percaya diri, mengatasi gugup, &amp; struktur bicara</li>
            <li><strong>Day 2 (Practice Session):</strong> Opening showcase, praktik langsung, dan sesi feedback dari mentor</li>
            <li><strong>Partner &amp; Pendukung:</strong> GenSmart Indonesia, Temanmu Community, Perempuan Berbudaya, dan lainnya</li>
          </ul>
          <p>Gabung grup WhatsApp komunitas untuk dapat kabar lebih dulu kalau batch berikutnya dibuka.</p>
        </div>
        <div class="modal-actions">
          <a href="https://chat.whatsapp.com/F3lPFX7E1nM65sBxYS0qyt" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Gabung Waitlist di WA ↗</a>
          <a href="mailto:mahirbersuara@gmail.com?subject=Kolaborasi%20SUARA%20Bootcamp" class="btn btn-ghost-cream">Email Kolaborasi</a>
        </div>
      `,
      impactModal: `
        <span class="modal-kicker">School Outreach · Ep. 01</span>
        <h3 class="modal-title" id="modalTitle"><em>#Speak</em>ForImpact</h3>
        <div class="modal-media-box">
          <video controls playsinline preload="metadata" poster="assets/speak-impact-room.jpg">
            <source src="assets/speak-for-impact-ep1.mp4" type="video/mp4" />
          </video>
        </div>
        <div class="modal-body">
          <p>Inisiatif kunjungan dan workshop public speaking ke sekolah-sekolah agar siswa lebih siap menghadapi presentasi, organisasi, hingga wawancara kuliah dan kerja.</p>
          <ul class="modal-list">
            <li><strong>Episode 1:</strong> Siswa kelas 12 di <em>SMK Bakti Idhata</em> Jakarta</li>
            <li><strong>Format:</strong> Sesi interaktif, simulasi panggung ringan, dan QnA santai</li>
            <li><strong>Kolaborasi:</strong> Terbuka untuk OSIS, MPK, BEM, dan komunitas pemuda</li>
          </ul>
          <p>Tertarik mengundang Mahir Bersuara ke sekolah atau kampusmu? Hubungi kami lewat email <strong>mahirbersuara@gmail.com</strong> atau DM Instagram!</p>
        </div>
        <div class="modal-actions">
          <a href="mailto:mahirbersuara@gmail.com?subject=Undangan%20%23SpeakForImpact" class="btn btn-gold">Email Kami ↗</a>
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-cream">DM @mahir.bersuara ↗</a>
        </div>
      `,
      anggi: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 01/05</span>
        <h3 class="modal-title" id="modalTitle">Anggi <em>Marzuki</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-01-anggi.jpg" alt="Poster Anggi Marzuki — 01/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>Content Creator · Beasiswa Unggulan Awardee · Exchange at UM Law · Duta UI</strong></p>
          <blockquote class="modal-quote">“Public speaking is not about having the perfect words, but having the courage to speak.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
        </div>
      `,
      dwisania: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 02/05</span>
        <h3 class="modal-title" id="modalTitle">Dwi<em>sania</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-02-dwisania.jpg" alt="Poster Dwisania — 02/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>Speaker · Digital Creator · Pemuda Pelopor Ciamis · Mojang Jawa Barat 2024</strong></p>
          <blockquote class="modal-quote">“Every time you step up to speak, you become a little more fearless.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
        </div>
      `,
      belinda: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 03/05</span>
        <h3 class="modal-title" id="modalTitle">Belinda <em>Amelia</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-03-belinda.jpg" alt="Poster Belinda Amelia — 03/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>Public Speaker · MC</strong></p>
          <blockquote class="modal-quote">“A powerful voice is not the loudest one, but the one that leaves an impact.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
        </div>
      `,
      serafin: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 04/05</span>
        <h3 class="modal-title" id="modalTitle">Serafin <em>Ernesta</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-04-serafin.jpg" alt="Poster Serafin Ernesta — 04/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>Bilingual MC · Talent · Singer</strong></p>
          <blockquote class="modal-quote">“Mastering the pause is as powerful as mastering the word.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
        </div>
      `,
      cleo: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 05/05</span>
        <h3 class="modal-title" id="modalTitle">Cleo <em>Ardelia</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-05-cleo.jpg" alt="Poster Cleo Ardelia — 05/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>MC · Talent · Brand Ambassador Of BRI Bank</strong></p>
          <blockquote class="modal-quote">“The future belongs to those who believe in the beauty of their dreams.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
        </div>
      `,
      salma: `
        <span class="modal-kicker">Collab Reel · @fitrisitisalma</span>
        <h3 class="modal-title" id="modalTitle">Trilingual MC <em>with Salma</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/reel-salma-trilingual.jpg" alt="Cover Trilingual MC with Salma" />
        </div>
        <div class="modal-body">
          <p><strong>Indonesian • English • Russian (#fibui #sasrus)</strong></p>
          <p>Menampilkan praktik menjadi MC tiga bahasa di hadapan Duta Besar Rusia dan Dekan Fakultas pada acara Book Donation Ceremony — bukti bahwa latihan terarah membuka panggung global.</p>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Tonton di Instagram ↗</a>
        </div>
      `,
      joinPosterModal: `
        <span class="modal-kicker">Join Here! · WhatsApp Community</span>
        <h3 class="modal-title" id="modalTitle">Gabung <em>Teman Tutur</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/join-wa-poster-new.jpg" alt="Poster resmi Join WhatsApp Community Sekarang Mahir Bersuara" />
        </div>
        <div class="modal-body">
          <p>Scan QR Code di poster atau klik tombol di bawah untuk langsung masuk ke grup WhatsApp komunitas Mahir Bersuara!</p>
        </div>
        <div class="modal-actions">
          <a href="https://chat.whatsapp.com/F3lPFX7E1nM65sBxYS0qyt" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Buka Link Grup WA ↗</a>
        </div>
      `,
      mbcQrModal: `
        <span class="modal-kicker">Event Utama · MBC 2027</span>
        <h3 class="modal-title" id="modalTitle">QR Pendaftaran <em>MBC 2027</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/qr-pendaftaran-mbc.png" alt="QR Code Pendaftaran MBC 2027" style="background:#fff;padding:1rem;max-height:300px;" />
        </div>
        <div class="modal-body">
          <p>Scan barcode ini untuk langsung menuju formulir pendaftaran resmi <strong>Mahir Bersuara Competition 2027</strong> (biaya Rp25.000, usia 13–22 tahun).</p>
          <p>Batas submit video Reels: <strong>28 Februari 2027 • 23:59 WIB</strong>. Ada kendala? DM Instagram <code>@mahir.bersuara</code>.</p>
        </div>
        <div class="modal-actions">
          <a href="/mbc-2027/" class="btn btn-gold">Buka Portal Lengkap MBC 2027 →</a>
        </div>
      `
    },
    en: {
      ambassadorModal: `
        <span class="modal-kicker">Flagship Program · Batch 1</span>
        <h3 class="modal-title" id="modalTitle">Student Ambassador <em>Guidebook</em></h3>
        <div class="modal-body">
          <p>A community ambassador program for <strong>January – March 2027</strong> designed for high school and university students who want to grow and champion safe public speaking spaces around them.</p>
          <ul class="modal-list">
            <li><strong>Selection Timeline:</strong> December 19, 2026 – January 6, 2027</li>
            <li><strong>Fee:</strong> 100% free &amp; beginner friendly</li>
            <li><strong>Role Focus:</strong> Content campaigns, community discussions, and campus/school representation</li>
            <li><strong>Benefits:</strong> National Teman Tutur network, exclusive mentoring, and community portfolio</li>
          </ul>
          <p>Make sure to review the official guidebook before submitting your application!</p>
        </div>
        <div class="modal-actions">
          <a href="https://bit.ly/PendaftaranSAMahirBersuara" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Application Form ↗</a>
          <a href="https://bit.ly/GuidebookSAMahirBersuara" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-cream">Read Guidebook ↗</a>
        </div>
      `,
      bootcampModal: `
        <span class="modal-kicker">2-Day Intensive · Speak · Unite · Amplify · Rise · Act</span>
        <h3 class="modal-title" id="modalTitle">SUARA <em>Bootcamp</em></h3>
        <div class="modal-media-box">
          <img src="assets/suara-bootcamp-300.jpg" alt="SUARA Bootcamp Thank You 300+ Teman Tutur" />
        </div>
        <div class="modal-body">
          <p>A two-day intensive program that brought together more than <strong>300+ Teman Tutur</strong> in one warm, practical learning room.</p>
          <ul class="modal-list">
            <li><strong>Day 1 (Material Session):</strong> Confidence mindset, overcoming nerves, &amp; speech structure</li>
            <li><strong>Day 2 (Practice Session):</strong> Opening showcase, live speaking practice, and mentor feedback</li>
            <li><strong>Partners &amp; Supporters:</strong> GenSmart Indonesia, Temanmu Community, Perempuan Berbudaya, and more</li>
          </ul>
          <p>Join our WhatsApp community to get notified first when the next batch opens.</p>
        </div>
        <div class="modal-actions">
          <a href="https://chat.whatsapp.com/F3lPFX7E1nM65sBxYS0qyt" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Join Waitlist on WA ↗</a>
          <a href="mailto:mahirbersuara@gmail.com?subject=SUARA%20Bootcamp%20Collaboration" class="btn btn-ghost-cream">Email Collaboration</a>
        </div>
      `,
      impactModal: `
        <span class="modal-kicker">School Outreach · Ep. 01</span>
        <h3 class="modal-title" id="modalTitle"><em>#Speak</em>ForImpact</h3>
        <div class="modal-media-box">
          <video controls playsinline preload="metadata" poster="assets/speak-impact-room.jpg">
            <source src="assets/speak-for-impact-ep1.mp4" type="video/mp4" />
          </video>
        </div>
        <div class="modal-body">
          <p>School visits and public speaking workshops helping students feel more prepared for presentations, student organizations, college admissions, and interviews.</p>
          <ul class="modal-list">
            <li><strong>Episode 1:</strong> 12th-grade students at <em>SMK Bakti Idhata</em> Jakarta</li>
            <li><strong>Format:</strong> Interactive sessions, light stage simulations, and open Q&amp;A</li>
            <li><strong>Collaboration:</strong> Open to student councils, campus boards, and youth communities</li>
          </ul>
          <p>Want to invite Mahir Bersuara to your school or campus? Reach us at <strong>mahirbersuara@gmail.com</strong> or Instagram DM!</p>
        </div>
        <div class="modal-actions">
          <a href="mailto:mahirbersuara@gmail.com?subject=%23SpeakForImpact%20Invitation" class="btn btn-gold">Email Us ↗</a>
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-cream">DM @mahir.bersuara ↗</a>
        </div>
      `,
      anggi: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 01/05</span>
        <h3 class="modal-title" id="modalTitle">Anggi <em>Marzuki</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-01-anggi.jpg" alt="Poster Anggi Marzuki — 01/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>Content Creator · Beasiswa Unggulan Awardee · Exchange at UM Law · Duta UI</strong></p>
          <blockquote class="modal-quote">“Public speaking is not about having the perfect words, but having the courage to speak.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">View on Instagram ↗</a>
        </div>
      `,
      dwisania: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 02/05</span>
        <h3 class="modal-title" id="modalTitle">Dwi<em>sania</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-02-dwisania.jpg" alt="Poster Dwisania — 02/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>Speaker · Digital Creator · Pemuda Pelopor Ciamis · Mojang Jawa Barat 2024</strong></p>
          <blockquote class="modal-quote">“Every time you step up to speak, you become a little more fearless.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">View on Instagram ↗</a>
        </div>
      `,
      belinda: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 03/05</span>
        <h3 class="modal-title" id="modalTitle">Belinda <em>Amelia</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-03-belinda.jpg" alt="Poster Belinda Amelia — 03/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>Public Speaker · MC</strong></p>
          <blockquote class="modal-quote">“A powerful voice is not the loudest one, but the one that leaves an impact.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">View on Instagram ↗</a>
        </div>
      `,
      serafin: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 04/05</span>
        <h3 class="modal-title" id="modalTitle">Serafin <em>Ernesta</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-04-serafin.jpg" alt="Poster Serafin Ernesta — 04/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>Bilingual MC · Talent · Singer</strong></p>
          <blockquote class="modal-quote">“Mastering the pause is as powerful as mastering the word.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">View on Instagram ↗</a>
        </div>
      `,
      cleo: `
        <span class="modal-kicker">Behind The Mic Vol. 02 · 05/05</span>
        <h3 class="modal-title" id="modalTitle">Cleo <em>Ardelia</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/btm-05-cleo.jpg" alt="Poster Cleo Ardelia — 05/05 Behind The Mic Vol. 02" />
        </div>
        <div class="modal-body">
          <p><strong>MC · Talent · Brand Ambassador Of BRI Bank</strong></p>
          <blockquote class="modal-quote">“The future belongs to those who believe in the beauty of their dreams.”</blockquote>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">View on Instagram ↗</a>
        </div>
      `,
      salma: `
        <span class="modal-kicker">Collab Reel · @fitrisitisalma</span>
        <h3 class="modal-title" id="modalTitle">Trilingual MC <em>with Salma</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/reel-salma-trilingual.jpg" alt="Cover Trilingual MC with Salma" />
        </div>
        <div class="modal-body">
          <p><strong>Indonesian • English • Russian (#fibui #sasrus)</strong></p>
          <p>Showcasing trilingual MC practice in front of the Russian Ambassador and Faculty Dean during the Book Donation Ceremony — proof that deliberate practice opens global stages.</p>
        </div>
        <div class="modal-actions">
          <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Watch on Instagram ↗</a>
        </div>
      `,
      joinPosterModal: `
        <span class="modal-kicker">Join Here! · WhatsApp Community</span>
        <h3 class="modal-title" id="modalTitle">Join <em>Teman Tutur</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/join-wa-poster-new.jpg" alt="Official Join WhatsApp Community poster for Mahir Bersuara" />
        </div>
        <div class="modal-body">
          <p>Scan the QR code on the poster or tap the button below to jump straight into the Mahir Bersuara WhatsApp community!</p>
        </div>
        <div class="modal-actions">
          <a href="https://chat.whatsapp.com/F3lPFX7E1nM65sBxYS0qyt" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Open WhatsApp Link ↗</a>
        </div>
      `,
      mbcQrModal: `
        <span class="modal-kicker">Main Event · MBC 2027</span>
        <h3 class="modal-title" id="modalTitle">MBC 2027 <em>Registration QR</em></h3>
        <div class="modal-media-box modal-media-box--poster">
          <img src="assets/qr-pendaftaran-mbc.png" alt="MBC 2027 Registration QR Code" style="background:#fff;padding:1rem;max-height:300px;" />
        </div>
        <div class="modal-body">
          <p>Scan this QR code to open the official <strong>Mahir Bersuara Competition 2027</strong> registration form (fee Rp25,000, ages 13–22).</p>
          <p>Reels submission deadline: <strong>February 28, 2027 • 23:59 WIB</strong>. Need help? DM Instagram <code>@mahir.bersuara</code>.</p>
        </div>
        <div class="modal-actions">
          <a href="/mbc-2027/" class="btn btn-gold">Open Full MBC 2027 Portal →</a>
        </div>
      `
    }
  };

  let currentLang = "id";
  try {
    const saved = localStorage.getItem("mb_lang");
    if (saved === "en" || saved === "id") currentLang = saved;
  } catch {}

  const t = (key) => i18n[currentLang]?.[key] ?? i18n.id[key] ?? key;

  /* -------------------------------------------------------
     1. Sticky Header & Scroll Progress
  ------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");

  const handleScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 40);

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progress.style.width = `${pct}%`;
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* -------------------------------------------------------
     2. Mobile Menu Toggle
  ------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (navToggle && mobileMenu) {
    const closeMenu = () => {
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.hidden = !isOpen;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* -------------------------------------------------------
     3. Scroll Reveal Observer (safe fallback so tall blocks never stay hidden)
  ------------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  const revealVisibleAboveFold = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 40 && rect.bottom > -40) {
        el.classList.add("is-visible");
      }
    });
  };

  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    window.addEventListener("scroll", revealVisibleAboveFold, { passive: true });
    revealVisibleAboveFold();
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* -------------------------------------------------------
     4. Behind The Mic Filter Pills
  ------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-pill");
  const speakerCards = document.querySelectorAll("[data-speaker]");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      speakerCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* -------------------------------------------------------
     5. Interactive Tips Carousel
  ------------------------------------------------------- */
  const carousel = document.getElementById("tipsCarousel");
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".carousel-dots .dot");
  const counter = document.getElementById("slideCounter");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  let current = 0;

  const goToSlide = (index) => {
    if (!slides.length) return;
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
    if (counter) counter.textContent = `0${current + 1} / 0${slides.length}`;
  };

  if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(current + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => goToSlide(Number(dot.dataset.goto)));
  });

  if (carousel) {
    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goToSlide(current - 1);
      if (e.key === "ArrowRight") goToSlide(current + 1);
    });

    let touchStartX = 0;
    carousel.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 42) {
        goToSlide(diff < 0 ? current + 1 : current - 1);
      }
    }, { passive: true });
  }

  /* -------------------------------------------------------
     6. 15-Second Breathing Warm-up Timer
  ------------------------------------------------------- */
  const timerBtn = document.getElementById("timerBtn");
  const timerDisplay = document.getElementById("timerDisplay");
  const timerHint = document.getElementById("timerHint");
  let timerInterval = null;
  let secondsLeft = 15;
  let timerState = "idle"; // idle | inhale | hold | exhale | done

  const syncTimerText = () => {
    if (!timerBtn || !timerHint) return;
    if (timerState === "idle") {
      timerHint.textContent = t("tips.timerIdle");
      timerBtn.textContent = t("tips.timerStart");
    } else if (timerState === "inhale") {
      timerHint.textContent = t("tips.timerInhale");
      timerBtn.textContent = t("tips.timerReset");
    } else if (timerState === "hold") {
      timerHint.textContent = t("tips.timerHold");
      timerBtn.textContent = t("tips.timerReset");
    } else if (timerState === "exhale") {
      timerHint.textContent = t("tips.timerExhale");
      timerBtn.textContent = t("tips.timerReset");
    } else if (timerState === "done") {
      timerHint.textContent = t("tips.timerDone");
      timerBtn.textContent = t("tips.timerRepeat");
    }
  };

  if (timerBtn && timerDisplay && timerHint) {
    timerBtn.addEventListener("click", () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        secondsLeft = 15;
        timerState = "idle";
        timerDisplay.textContent = "00:15";
        syncTimerText();
        return;
      }

      secondsLeft = 15;
      timerState = "inhale";
      timerDisplay.textContent = "00:15";
      syncTimerText();

      timerInterval = setInterval(() => {
        secondsLeft -= 1;
        timerDisplay.textContent = `00:${String(Math.max(0, secondsLeft)).padStart(2, "0")}`;

        if (secondsLeft === 11) {
          timerState = "hold";
          syncTimerText();
        } else if (secondsLeft === 7) {
          timerState = "exhale";
          syncTimerText();
        } else if (secondsLeft <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          timerState = "done";
          syncTimerText();
        }
      }, 1000);
    });
  }

  /* -------------------------------------------------------
     7. FAQ Accordion
  ------------------------------------------------------- */
  const accItems = document.querySelectorAll(".acc-item");
  const refreshOpenAccordions = () => {
    accItems.forEach((item) => {
      if (item.classList.contains("is-open")) {
        const panel = item.querySelector(".acc-panel");
        if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  };

  accItems.forEach((item) => {
    const trigger = item.querySelector(".acc-trigger");
    const panel = item.querySelector(".acc-panel");
    if (!trigger || !panel) return;

    if (item.classList.contains("is-open")) {
      panel.style.maxHeight = `${panel.scrollHeight}px`;
    }

    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");

      accItems.forEach((other) => {
        other.classList.remove("is-open");
        const ot = other.querySelector(".acc-trigger");
        const op = other.querySelector(".acc-panel");
        if (ot) ot.setAttribute("aria-expanded", "false");
        if (op) op.style.maxHeight = "0px";
      });

      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  /* -------------------------------------------------------
     8. Modals (Programs & Behind The Mic Speakers)
  ------------------------------------------------------- */
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  let activeModalKey = null;

  const openModal = (key) => {
    const dict = modalDataByLang[currentLang] || modalDataByLang.id;
    if (!modalBackdrop || !modalContent || !dict[key]) return;
    activeModalKey = key;
    modalContent.innerHTML = dict[key];
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    activeModalKey = null;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal));
  });

  speakerCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.speaker));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.speaker);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) closeModal();
  });

  /* -------------------------------------------------------
     9. Copy Community Link Button
  ------------------------------------------------------- */
  const copyBtn = document.getElementById("copyLinkBtn");
  const copyToast = document.getElementById("copyToast");

  if (copyBtn && copyToast) {
    copyBtn.addEventListener("click", async () => {
      const text = copyBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        copyToast.textContent = t("join.copied");
      } catch {
        copyToast.textContent = `${t("join.copyManual")} ${text}`;
      }
      setTimeout(() => {
        copyToast.textContent = "";
      }, 3200);
    });
  }

  /* -------------------------------------------------------
     10. Apply Language Switcher (ID | EN)
  ------------------------------------------------------- */
  const langButtons = document.querySelectorAll(".lang-btn[data-lang]");

  const applyLanguage = (lang) => {
    currentLang = lang === "en" ? "en" : "id";
    document.documentElement.lang = currentLang;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (i18n[currentLang]?.[key] !== undefined) {
        el.textContent = i18n[currentLang][key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (i18n[currentLang]?.[key] !== undefined) {
        el.innerHTML = i18n[currentLang][key];
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    syncTimerText();
    refreshOpenAccordions();

    if (activeModalKey && modalBackdrop && !modalBackdrop.hidden) {
      openModal(activeModalKey);
    }

    try {
      localStorage.setItem("mb_lang", currentLang);
    } catch {}
  };

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Apply persisted language on load (defaults to ID)
  applyLanguage(currentLang);

  /* -------------------------------------------------------
     11. MBC 2027 Live Countdown Timer
  ------------------------------------------------------- */
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMins = document.getElementById("cdMins");
  const cdSecs = document.getElementById("cdSecs");

  if (cdDays && cdHours && cdMins && cdSecs) {
    const targetMs = new Date("2027-02-28T23:59:00+07:00").getTime();
    const tickCountdown = () => {
      const diff = Math.max(0, targetMs - Date.now());
      cdDays.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
      cdHours.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
      cdMins.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
      cdSecs.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
    };
    tickCountdown();
    setInterval(tickCountdown, 1000);
  }
})();
