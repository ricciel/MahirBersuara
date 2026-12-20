/* =========================================================
   MAHIR BERSUARA — INTERACTIVITY
   - Sticky navbar + scroll progress bar
   - Mobile menu drawer
   - Scroll reveal observer
   - Behind The Mic filter pills
   - Interactive "Ngomong Masih Gugup?" carousel + swipe + keys
   - 15-second breathing warm-up timer
   - QnA accordion
   - Modal system (Guidebook, Bootcamp, #SpeakForImpact, Speakers)
   - Copy community link toast
========================================================= */

(() => {
  "use strict";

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
     3. Scroll Reveal Observer
  ------------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* -------------------------------------------------------
     4. Behind The Mic Filter Pills
  ------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-pill");
  const speakerCards = document.querySelectorAll(".speaker-card");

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

  if (timerBtn && timerDisplay && timerHint) {
    timerBtn.addEventListener("click", () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        secondsLeft = 15;
        timerDisplay.textContent = "00:15";
        timerHint.textContent = "Tarik napas pelan sebelum mulai bicara biar suara stabil.";
        timerBtn.textContent = "Mulai Latihan Napas";
        return;
      }

      secondsLeft = 15;
      timerBtn.textContent = "Reset Timer";
      timerHint.textContent = "Tarik napas lewat hidung (4 detik)...";
      timerDisplay.textContent = "00:15";

      timerInterval = setInterval(() => {
        secondsLeft -= 1;
        timerDisplay.textContent = `00:${String(Math.max(0, secondsLeft)).padStart(2, "0")}`;

        if (secondsLeft === 11) {
          timerHint.textContent = "Tahan sebentar dengan bahu rileks (4 detik)...";
        } else if (secondsLeft === 7) {
          timerHint.textContent = "Hembuskan perlahan lewat mulut (7 detik)...";
        } else if (secondsLeft <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          timerHint.textContent = "Mantap! Suaramu lebih siap buat mulai bicara ✨";
          timerBtn.textContent = "Ulangi Latihan";
        }
      }, 1000);
    });
  }

  /* -------------------------------------------------------
     7. FAQ Accordion
  ------------------------------------------------------- */
  const accItems = document.querySelectorAll(".acc-item");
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

  const modalData = {
    ambassadorModal: `
      <span class="modal-kicker">Program Flagship · Batch 1</span>
      <h3 class="modal-title" id="modalTitle">Student Ambassador <em>Guidebook</em></h3>
      <div class="modal-body">
        <p>Program duta komunitas periode <strong>Januari – Maret 2027</strong> untuk pelajar dan mahasiswa yang ingin bertumbuh sekaligus mengajak lingkungan sekitarnya berani bersuara.</p>
        <ul class="modal-list">
          <li><strong>Timeline Seleksi:</strong> 19 Desember 2026 – 6 Januari 2027</li>
          <li><strong>Biaya:</strong> 100% gratis & ramah pemula (beginner friendly)</li>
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
      <span class="modal-kicker">2-Day Intensive</span>
      <h3 class="modal-title" id="modalTitle">SUARA <em>Bootcamp</em></h3>
      <div class="modal-body">
        <p>Program intensif dua hari (Day 1 & Day 2) yang telah mempertemukan lebih dari <strong>300+ Teman Tutur</strong> dalam satu ruang belajar hangat dan aplikatif.</p>
        <ul class="modal-list">
          <li><strong>Day 1:</strong> Fondasi mindset percaya diri, mengatasi gugup, & struktur bicara</li>
          <li><strong>Day 2:</strong> Opening showcase, praktik langsung, dan sesi feedback dari mentor</li>
          <li><strong>Cocok untuk:</strong> Pelajar, mahasiswa, dan pemula yang pengen loncatan latihan nyata</li>
        </ul>
        <p>Gabung grup WhatsApp komunitas untuk dapat kabar lebih dulu kalau batch berikutnya dibuka.</p>
      </div>
      <div class="modal-actions">
        <a href="https://bit.ly/KomunitasMahirBersuara" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Gabung Waitlist di WA ↗</a>
      </div>
    `,
    impactModal: `
      <span class="modal-kicker">School Outreach</span>
      <h3 class="modal-title" id="modalTitle"><em>#Speak</em>ForImpact</h3>
      <div class="modal-body">
        <p>Inisiatif kunjungan dan workshop public speaking ke sekolah-sekolah agar siswa lebih siap menghadapi presentasi, organisasi, hingga wawancara kuliah dan kerja.</p>
        <ul class="modal-list">
          <li><strong>Episode 1:</strong> Siswa kelas 12 di <em>SMK Bakti Idhata</em> Jakarta</li>
          <li><strong>Format:</strong> Sesi interaktif, simulasi panggung ringan, dan QnA santai</li>
          <li><strong>Kolaborasi:</strong> Terbuka untuk OSIS, MPK, BEM, dan komunitas pemuda</li>
        </ul>
        <p>Tertarik mengundang Mahir Bersuara ke sekolah atau kampusmu? Hubungi kami lewat DM Instagram!</p>
      </div>
      <div class="modal-actions">
        <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">DM @mahir.bersuara ↗</a>
      </div>
    `,
    anggi: `
      <span class="modal-kicker">Behind The Mic Vol. 02 · 01/05</span>
      <h3 class="modal-title" id="modalTitle">Anggi <em>Marzuki</em></h3>
      <div class="modal-body">
        <p><strong>Content Creator · Beasiswa Unggulan Awardee · Exchange at UM Law · Duta UI</strong></p>
        <p>Menjadi pembuka seri Behind The Mic Vol. 02 yang merayakan suara perempuan muda inspiratif. Kisah lengkap dan slide highlight-nya bisa dilihat langsung di feed Instagram <code>@mahir.bersuara</code>.</p>
      </div>
      <div class="modal-actions">
        <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
      </div>
    `,
    dwisania: `
      <span class="modal-kicker">Behind The Mic Vol. 02 · 02/05</span>
      <h3 class="modal-title" id="modalTitle">Dwi<em>sania</em></h3>
      <div class="modal-body">
        <p><strong>Speaker · Digital Creator · Pemuda Pelopor Ciamis · Mojang Jawa Barat 2024</strong></p>
        <p>Berbagi perjalanan tentang bagaimana kemampuan komunikasi membuka jalan di ruang kepemudaan dan kreasi konten berdampak.</p>
      </div>
      <div class="modal-actions">
        <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
      </div>
    `,
    belinda: `
      <span class="modal-kicker">Behind The Mic Vol. 02 · 03/05</span>
      <h3 class="modal-title" id="modalTitle">Belinda <em>Amelia</em></h3>
      <div class="modal-body">
        <p><strong>Public Speaker · Master of Ceremony</strong></p>
        <p>Menghadirkan sudut pandang hangat soal konsistensi latihan dan ketenangan di atas panggung untuk para Teman Tutur yang baru mulai.</p>
      </div>
      <div class="modal-actions">
        <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
      </div>
    `,
    serafin: `
      <span class="modal-kicker">Behind The Mic Vol. 02 · 04/05</span>
      <h3 class="modal-title" id="modalTitle">Serafin <em>Ernesta</em></h3>
      <div class="modal-body">
        <p><strong>Bilingual MC · Talent · Singer</strong></p>
        <p>Menginspirasi lewat pengolahan vokal, percaya diri lintas bahasa, dan energi panggung yang akrab bagi audiens muda.</p>
      </div>
      <div class="modal-actions">
        <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
      </div>
    `,
    cleo: `
      <span class="modal-kicker">Behind The Mic Vol. 02 · 05/05</span>
      <h3 class="modal-title" id="modalTitle">Cleo <em>Ardelia</em></h3>
      <div class="modal-body">
        <p><strong>MC · Talent · Brand Ambassador of BRI Bank</strong></p>
        <p>Menutup rangkaian edisi 02 dengan cerita autentik soal menjaga profesionalitas sekaligus tetap membumi saat membawakan acara.</p>
      </div>
      <div class="modal-actions">
        <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Lihat di Instagram ↗</a>
      </div>
    `,
    salma: `
      <span class="modal-kicker">Collab Reel · @fitrisitisalma</span>
      <h3 class="modal-title" id="modalTitle">Trilingual MC <em>with Salma</em></h3>
      <div class="modal-body">
        <p><strong>Indonesian · English · Russian (#fibui #sasrus)</strong></p>
        <p>Menampilkan praktik menjadi MC tiga bahasa di hadapan Duta Besar Rusia dan Dekan Fakultas — bukti bahwa latihan terarah membuka panggung global.</p>
      </div>
      <div class="modal-actions">
        <a href="https://www.instagram.com/mahir.bersuara/" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Tonton di Instagram ↗</a>
      </div>
    `
  };

  const openModal = (key) => {
    if (!modalBackdrop || !modalContent || !modalData[key]) return;
    modalContent.innerHTML = modalData[key];
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal));
  });

  speakerCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.speaker));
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
        copyToast.textContent = "Tautan grup WhatsApp berhasil disalin! ✨";
      } catch {
        copyToast.textContent = `Salin manual: ${text}`;
      }
      setTimeout(() => {
        copyToast.textContent = "";
      }, 3200);
    });
  }
})();
