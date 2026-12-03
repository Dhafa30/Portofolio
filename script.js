(function () {
  const TRANSLATIONS = {
    id: {
      skip: "Lewati ke konten utama",
      "nav.profile": "Profil",
      "nav.education": "Pendidikan",
      "nav.skills": "Keahlian",
      "nav.contact": "Kontak",
      "nav.theme": "Gelap",
      "nav.print": "Cetak CV",
      "hero.kicker": "Jakarta Timur · Terbuka untuk peluang kerja penuh waktu",
      "hero.role": "Fresh Graduate S1 Informatika · Administrasi Perkantoran (OTKP)",
      "hero.summary":
        "Lulusan S1 Informatika Universitas Bina Sarana Informatika (IPK 3,87/4,00) dengan latar belakang SMK Otomatisasi dan Tata Kelola Perkantoran. Menguasai dasar administrasi perkantoran, pengolahan data, serta pemrograman dan basis data dasar untuk mendukung operasional kerja yang rapi dan efisien.",
      "hero.wa": "WhatsApp · 0822-9894-9954",
      "hero.email": "Salin Email",
      "hero.print": "Simpan PDF",
      "hero.caption": "S1 Informatika (IPK 3,87) · Jatinegara, Jakarta Timur",
      "profile.heading": "Profil &amp; Data Diri",
      "profile.p1":
        "Saya memadukan keterampilan administratif dari pendidikan kejuruan OTKP dengan pemahaman sistem informasi dari program studi S1 Informatika. Terbiasa bekerja dengan teliti dalam pengarsipan dokumen, korespondensi surat-menyurat, entri dan pengolahan data, serta penyusunan laporan.",
      "profile.p2":
        "Di luar akademik, keaktifan saya di ekstrakurikuler Taekwondo membentuk kedisiplinan, ketahanan fisik, dan kerja sama tim yang baik. Saya siap beradaptasi cepat dengan budaya dan alur kerja perusahaan.",
      "profile.dobLbl": "Tempat, Tanggal Lahir",
      "profile.dobVal": "Jakarta, 30 November 2004",
      "profile.phoneLbl": "Telepon / WhatsApp",
      "profile.addrLbl": "Alamat",
      "profile.rolesLbl": "Posisi yang Diminati",
      "profile.rolesVal":
        "Staff Administrasi, Pengolahan &amp; Input Data, Document Control, IT Support",
      "edu.heading": "Pendidikan &amp; Organisasi",
      "edu.gpa": "IPK 3,87 / 4,00",
      "edu.ubsiSub": "S1 Informatika",
      "edu.ubsiDesc":
        "Mempelajari dasar pemrograman, perancangan basis data, pengolahan data, serta pemecahan masalah berbasis teknologi informasi.",
      "edu.smkYear": "Lulus 2022",
      "edu.smkSub": "Otomatisasi dan Tata Kelola Perkantoran (OTKP)",
      "edu.smkDesc":
        "Fokus pada administrasi perkantoran, kearsipan, korespondensi surat-menyurat, penyusunan laporan, serta aplikasi Microsoft Office.",
      "edu.smpYear": "Lulus 2019",
      "edu.sdYear": "Lulus 2016",
      "edu.orgHeading": "Pengalaman Organisasi",
      "edu.orgTitle": "Ekstrakurikuler Taekwondo – SMK Jakarta Timur 1",
      "edu.orgDesc":
        "Melatih kedisiplinan, ketahanan fisik, sportivitas, dan kerja sama tim melalui latihan rutin serta kegiatan organisasi sekolah.",
      "skills.heading": "Keahlian",
      "skills.all": "Semua",
      "skills.admin": "Administrasi",
      "skills.tech": "Teknologi &amp; Data",
      "skills.soft": "Soft Skills",
      "skills.s1Title": "Administrasi &amp; Kearsipan",
      "skills.s1Desc":
        "Pengelolaan dokumen masuk/keluar, pengelompokan arsip fisik maupun digital, serta kerapian dokumentasi kantor.",
      "skills.s2Title": "Korespondensi &amp; Surat-menyurat",
      "skills.s2Desc":
        "Penyusunan surat dinas, memo internal, dan komunikasi tertulis formal sesuai tata naskah perkantoran.",
      "skills.s3Title": "Microsoft Word, Excel, PowerPoint",
      "skills.s3Desc":
        "Pemformatan dokumen di Word, pengolahan data &amp; tabel di Excel, serta pembuatan materi presentasi di PowerPoint.",
      "skills.s4Title": "Penyusunan Laporan",
      "skills.s4Desc":
        "Merangkum data dan catatan operasional menjadi laporan berkala yang jelas dan mudah ditinjau.",
      "skills.s5Title": "Dasar Pemrograman &amp; Basis Data",
      "skills.s5Desc":
        "Memahami logika pemrograman, struktur tabel relasional, dan pengelolaan dasar basis data dari studi S1 Informatika.",
      "skills.s6Title": "Pengolahan &amp; Input Data",
      "skills.s6Desc":
        "Entri data dengan ketelitian tinggi, pemeriksaan ulang keakuratan data, dan penataan data agar siap pakai.",
      "skills.ss1Title": "Disiplin &amp; Tepat Waktu",
      "skills.ss1Desc":
        "Konsisten menjaga jadwal kerja, ketepatan tenggat waktu, dan kepatuhan pada prosedur tim.",
      "skills.ss2Title": "Kerja Tim &amp; Komunikasi",
      "skills.ss2Desc":
        "Terbiasa berkoordinasi dengan rekan kerja secara sopan, jelas, dan kooperatif.",
      "skills.ss3Title": "Cepat Belajar &amp; Adaptif",
      "skills.ss3Desc":
        "Mudah menyesuaikan diri dengan sistem kerja baru, perangkat lunak perusahaan, dan arahan atasan.",
      "skills.ss4Title": "Teliti &amp; Bertanggung Jawab",
      "skills.ss4Desc":
        "Memeriksa ulang setiap hasil pekerjaan untuk menjaga akurasi serta menyelesaikan tugas hingga tuntas.",
      "contact.heading": "Kontak",
      "contact.intro":
        "Jika profil saya sesuai dengan kebutuhan tim Anda, silakan hubungi saya langsung melalui kontak di bawah ini atau kirim pesan singkat.",
      "contact.waLbl": "WhatsApp / Telepon",
      "contact.copy": "Salin",
      "contact.addrLbl": "Domisili",
      "contact.webLbl": "Portofolio Online",
      "contact.nameLbl": "Nama / HRD",
      "contact.companyLbl": "Perusahaan (Opsional)",
      "contact.msgLbl": "Pesan",
      "contact.sendWa": "Kirim via WhatsApp",
      "contact.sendEmail": "Kirim via Email",
      "footer.top": "Kembali ke atas",
    },
    en: {
      skip: "Skip to main content",
      "nav.profile": "Profile",
      "nav.education": "Education",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "nav.theme": "Dark",
      "nav.print": "Print CV",
      "hero.kicker": "East Jakarta · Open for full-time opportunities",
      "hero.role": "B.Sc. in Informatics Fresh Graduate · Office Administration (OTKP)",
      "hero.summary":
        "Informatics graduate from Bina Sarana Informatika University (GPA 3.87/4.00) with a vocational background in Office Automation &amp; Governance (OTKP). Skilled in office administration, data processing, and foundational programming and databases for orderly, efficient operations.",
      "hero.wa": "WhatsApp · 0822-9894-9954",
      "hero.email": "Copy Email",
      "hero.print": "Save PDF",
      "hero.caption": "B.Sc. Informatics (GPA 3.87) · Jatinegara, East Jakarta",
      "profile.heading": "Profile &amp; Details",
      "profile.p1":
        "I combine administrative discipline from vocational OTKP training with information technology fundamentals from my Informatics degree. I am accustomed to working carefully on document archiving, business correspondence, data entry and processing, and report preparation.",
      "profile.p2":
        "Outside academics, participating in Taekwondo built my discipline, endurance, and teamwork. I adapt quickly to company workflows and am ready to contribute professionally.",
      "profile.dobLbl": "Place, Date of Birth",
      "profile.dobVal": "Jakarta, November 30, 2004",
      "profile.phoneLbl": "Phone / WhatsApp",
      "profile.addrLbl": "Address",
      "profile.rolesLbl": "Target Roles",
      "profile.rolesVal":
        "Administrative Staff, Data Entry &amp; Processing, Document Control, IT Support",
      "edu.heading": "Education &amp; Organization",
      "edu.gpa": "GPA 3.87 / 4.00",
      "edu.ubsiSub": "Bachelor of Informatics (S1)",
      "edu.ubsiDesc":
        "Studied programming fundamentals, database design, data processing, and IT problem solving.",
      "edu.smkYear": "Graduated 2022",
      "edu.smkSub": "Office Automation &amp; Governance (OTKP)",
      "edu.smkDesc":
        "Focused on office administration, archiving, formal correspondence, reporting, and Microsoft Office.",
      "edu.smpYear": "Graduated 2019",
      "edu.sdYear": "Graduated 2016",
      "edu.orgHeading": "Organizational Experience",
      "edu.orgTitle": "Taekwondo Club – SMK Jakarta Timur 1",
      "edu.orgDesc":
        "Built discipline, physical endurance, sportsmanship, and teamwork through regular training and school activities.",
      "skills.heading": "Skills",
      "skills.all": "All",
      "skills.admin": "Administration",
      "skills.tech": "Tech &amp; Data",
      "skills.soft": "Soft Skills",
      "skills.s1Title": "Administration &amp; Archiving",
      "skills.s1Desc":
        "Managing incoming/outgoing documents, physical and digital filing, and maintaining organized office records.",
      "skills.s2Title": "Correspondence &amp; Letters",
      "skills.s2Desc":
        "Drafting official letters, internal memos, and formal written communication to office standards.",
      "skills.s3Title": "Microsoft Word, Excel, PowerPoint",
      "skills.s3Desc":
        "Formatting structured Word documents, processing data &amp; tables in Excel, and building clear PowerPoint decks.",
      "skills.s4Title": "Report Preparation",
      "skills.s4Desc":
        "Summarizing operational data and notes into concise, well-structured periodic reports.",
      "skills.s5Title": "Programming &amp; Database Basics",
      "skills.s5Desc":
        "Understanding programming logic, relational table structures, and foundational database management.",
      "skills.s6Title": "Data Processing &amp; Entry",
      "skills.s6Desc":
        "Accurate data entry, verification for record consistency, and structured data organization.",
      "skills.ss1Title": "Discipline &amp; Punctuality",
      "skills.ss1Desc":
        "Consistently respects work schedules, deadlines, and team operating procedures.",
      "skills.ss2Title": "Teamwork &amp; Communication",
      "skills.ss2Desc":
        "Experienced in coordinating across teams with clear, polite, and cooperative communication.",
      "skills.ss3Title": "Fast Learner &amp; Adaptable",
      "skills.ss3Desc":
        "Adapts readily to new workflows, internal software tools, and supervisor guidance.",
      "skills.ss4Title": "Detail-Oriented &amp; Responsible",
      "skills.ss4Desc":
        "Double-checks work for accuracy and follows every assignment through to completion.",
      "contact.heading": "Contact",
      "contact.intro":
        "If my profile matches what your team is looking for, please reach out directly or send a short message below.",
      "contact.waLbl": "WhatsApp / Phone",
      "contact.copy": "Copy",
      "contact.addrLbl": "Location",
      "contact.webLbl": "Online Portfolio",
      "contact.nameLbl": "Your Name / HR",
      "contact.companyLbl": "Company (Optional)",
      "contact.msgLbl": "Message",
      "contact.sendWa": "Send via WhatsApp",
      "contact.sendEmail": "Send via Email",
      "footer.top": "Back to top",
    },
  };

  let currentLang = localStorage.getItem("portfolio_lang") || "id";
  const root = document.documentElement;
  const toastEl = document.getElementById("toast");
  const themeBtn = document.getElementById("theme-toggle");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  function updateThemeButtonLabel() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    if (currentLang === "id") {
      themeBtn.textContent = isDark ? "Terang" : "Gelap";
    } else {
      themeBtn.textContent = isDark ? "Light" : "Dark";
    }
  }

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "id";
    root.setAttribute("lang", currentLang);
    localStorage.setItem("portfolio_lang", currentLang);

    const dict = TRANSLATIONS[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });

    updateThemeButtonLabel();

    const nameInput = document.getElementById("sender-name");
    const companyInput = document.getElementById("sender-company");
    const msgInput = document.getElementById("sender-message");
    if (nameInput) {
      nameInput.placeholder = currentLang === "id" ? "Nama Anda" : "Your name";
    }
    if (companyInput) {
      companyInput.placeholder = currentLang === "id" ? "Nama perusahaan" : "Company name";
    }
    if (msgInput) {
      msgInput.placeholder =
        currentLang === "id"
          ? "Tuliskan detail posisi atau jadwal wawancara..."
          : "Write role details or interview schedule...";
    }
  }

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", resolved);
    localStorage.setItem("portfolio_theme", resolved);
    updateThemeButtonLabel();
  }

  // Init theme (default light editorial paper unless user explicitly saved dark)
  const savedTheme = localStorage.getItem("portfolio_theme");
  applyTheme(savedTheme || "light");

  // Init language
  applyLanguage(currentLang);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Mobile menu
  const mobileBtn = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Skills filter
  const filterBtns = document.querySelectorAll(".tab-btn");
  const skillItems = document.querySelectorAll(".skill-item");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });

      skillItems.forEach((item) => {
        const cat = item.getAttribute("data-category");
        item.classList.toggle("is-hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  // Copy email
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "mdhafam3004@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch (_err) {
        const tmp = document.createElement("input");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(
        currentLang === "id" ? `Email disalin: ${email}` : `Email copied: ${email}`
      );
    });
  });

  // Print CV
  document.querySelectorAll(".print-trigger").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });

  // Contact form composer
  function buildComposedMessage() {
    const name = (document.getElementById("sender-name")?.value || "").trim();
    const company = (document.getElementById("sender-company")?.value || "").trim();
    const message = (document.getElementById("sender-message")?.value || "").trim();

    if (!name || !message) {
      showToast(
        currentLang === "id"
          ? "Mohon isi nama dan pesan terlebih dahulu."
          : "Please enter your name and message first."
      );
      return null;
    }

    const header = company ? `${name} (${company})` : name;
    const body =
      currentLang === "id"
        ? `Dari: ${header}\n\n${message}`
        : `From: ${header}\n\n${message}`;
    return { header, body };
  }

  const recruiterForm = document.getElementById("recruiter-form");
  if (recruiterForm) {
    recruiterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const composed = buildComposedMessage();
      if (!composed) return;
      const waUrl = `https://wa.me/6282298949954?text=${encodeURIComponent(composed.body)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  const sendEmailBtn = document.getElementById("send-email-form");
  if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", () => {
      const composed = buildComposedMessage();
      if (!composed) return;
      const subject =
        currentLang === "id"
          ? `Informasi Kesempatan Kerja - ${composed.header}`
          : `Career Opportunity - ${composed.header}`;
      window.location.href = `mailto:mdhafam3004@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(composed.body)}`;
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".site-nav a");
  if (sections.length && navLinks.length) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollY = window.scrollY + 120;
        let currentId = "";
        sections.forEach((sec) => {
          if (scrollY >= sec.offsetTop) {
            currentId = sec.getAttribute("id") || "";
          }
        });
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
      },
      { passive: true }
    );
  }
})();
