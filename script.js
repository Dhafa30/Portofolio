(function () {
  const TRANSLATIONS = {
    id: {
      skip: "Lewati ke konten utama",
      "nav.profile": "Profil",
      "nav.education": "Pendidikan",
      "nav.certificates": "Sertifikat",
      "nav.skills": "Keahlian",
      "nav.contact": "Kontak",
      "nav.print": "Cetak CV",
      "hero.kicker": "Jakarta Timur · Terbuka untuk peluang kerja penuh waktu",
      "hero.role": "Fresh Graduate S1 Informatika · Administrasi Perkantoran (OTKP)",
      "hero.summary":
        "Lulusan S1 Informatika Universitas Bina Sarana Informatika (IPK 3,87/4,00) dengan latar belakang SMK Otomatisasi dan Tata Kelola Perkantoran. Menguasai dasar administrasi perkantoran, pengolahan data, serta pemrograman dan basis data dasar untuk mendukung operasional kerja yang rapi dan efisien.",
      "hero.wa": "WhatsApp · 0822-9894-9954",
      "hero.email": "Salin Email",
      "hero.download": "Download CV (PDF)",
      "hero.caption": "S1 Informatika (IPK 3,87) · Jatinegara, Jakarta Timur",
      "profile.heading": "Profil &amp; Data Diri",
      "profile.p1":
        "Saya memadukan keterampilan administratif dari pendidikan kejuruan OTKP dengan pemahaman sistem informasi dari program studi S1 Informatika. Terbiasa bekerja dengan teliti dalam pengarsipan dokumen, korespondensi surat-menyurat, entri dan pengolahan data, serta penyusunan laporan.",
      "profile.p2":
        "Di luar akademik, keaktifan saya di ekstrakurikuler Taekwondo membentuk kedisiplinan, ketepatan waktu, dan kerja sama tim yang baik. Saya siap beradaptasi cepat dengan budaya dan alur kerja perusahaan.",
      "profile.dobLbl": "Tempat, Tanggal Lahir",
      "profile.dobVal": "Jakarta, 30 November 2004",
      "profile.phoneLbl": "Telepon / WhatsApp",
      "profile.addrLbl": "Alamat",
      "profile.rolesLbl": "Posisi yang Diminati",
      "profile.rolesVal":
        "Staff Administrasi, Pengolahan &amp; Input Data, Document Control, IT Support",
      "roles.title": "Pilih posisi untuk melihat kecocokan saya:",
      "roles.admin": "Staff Administrasi",
      "roles.data": "Pengolahan Data",
      "roles.doc": "Document Control",
      "roles.it": "IT &amp; Database",
      "roles.cta": "Hubungi untuk posisi ini →",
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
      "cert.heading": "Sertifikasi",
      "cert.railNote":
        "Sertifikat kompetensi nasional, jaringan internasional, dan kemampuan bahasa Inggris selama masa kuliah.",
      "cert.c1Date": "15 Sep 2025",
      "cert.c1Title": "Sertifikat Kompetensi — Analis Program",
      "cert.c1Meta": "No. 62010 2514 0004907 2025 · Berlaku 3 tahun",
      "cert.c1Desc":
        "Sertifikasi kompetensi nasional bidang Pengembang Perangkat Lunak mencakup 10 unit kompetensi: SQL, akses basis data, algoritma pemrograman, dokumentasi kode, debugging, code review, serta pengujian unit &amp; integrasi.",
      "cert.c2Date": "9 Agu 2025",
      "cert.c2Meta": "ID: 2508NA3073 · Berlaku 3 tahun",
      "cert.c2Desc":
        "Sertifikasi resmi jaringan komputer internasional dari Mikrotīkls SIA yang memvalidasi pemahaman konfigurasi dasar jaringan, routing, firewall, serta manajemen perangkat MikroTik.",
      "cert.c3Issuer": "Lembaga Bahasa UBSI",
      "cert.c3Date": "1 Mar 2026",
      "cert.c3Title": "TOEFL Prediction Test — Skor 577",
      "cert.c3Meta": "Listening 53 · Structure 60 · Reading 60",
      "cert.c3Desc":
        "Mengukur kemampuan pemahaman bahasa Inggris akademik dan profesional dengan hasil total 577, mencerminkan penguasaan tata bahasa tulis dan pemahaman bacaan tingkat lanjut.",
      "cert.previewBtn": "Lihat Sertifikat",
      "cert.downloadBtn": "Unduh PDF",
      "cert.verifyBtn": "Verifikasi ↗",
      "cert.openTab": "Buka di Tab Baru ↗",
      "skills.heading": "Keahlian",
      "skills.all": "Semua",
      "skills.admin": "Administrasi",
      "skills.tech": "Teknologi &amp; Data",
      "skills.soft": "Soft Skills",
      "skills.s1Title": "Administrasi &amp; Kearsipan",
      "skills.s1Desc":
        "Pengelolaan dokumen masuk/keluar, pengelompokan arsip fisik maupun digital, serta kerapian dokumentasi kantor.",
      "skills.s1Extra":
        "Siap menangani penomoran surat, indeks arsip kronologis/abjad, dan penataan berkas digital agar cepat ditemukan saat audit.",
      "skills.s2Title": "Korespondensi &amp; Surat-menyurat",
      "skills.s2Desc":
        "Penyusunan surat dinas, memo internal, dan komunikasi tertulis formal sesuai tata naskah perkantoran.",
      "skills.s2Extra":
        "Menguasai format surat resmi, email bisnis profesional, surat keterangan, dan notulensi/berita acara rapat.",
      "skills.s3Title": "Microsoft Word, Excel, PowerPoint",
      "skills.s3Desc":
        "Pemformatan dokumen di Word, pengolahan data &amp; tabel di Excel, serta pembuatan materi presentasi di PowerPoint.",
      "skills.s3Extra":
        "Mail merge &amp; styling laporan di Word, formula rekap/tabel terstruktur di Excel, dan slide ringkas yang mudah dipresentasikan.",
      "skills.s4Title": "Penyusunan Laporan",
      "skills.s4Desc":
        "Merangkum data dan catatan operasional menjadi laporan berkala yang jelas dan mudah ditinjau.",
      "skills.s4Extra":
        "Terbiasa menyusun rekapitulasi harian/bulanan dengan ringkasan poin utama agar memudahkan pengambilan keputusan atasan.",
      "skills.s5Title": "Dasar Pemrograman &amp; Basis Data",
      "skills.s5Desc":
        "Memahami logika pemrograman, struktur tabel relasional, dan pengelolaan dasar basis data dari studi S1 Informatika.",
      "skills.s5Extra":
        "Memahami dasar SQL/relasi tabel, logika alur sistem informasi, serta cepat beradaptasi dengan software internal kantor.",
      "skills.s6Title": "Pengolahan &amp; Input Data",
      "skills.s6Desc":
        "Entri data dengan ketelitian tinggi, pemeriksaan ulang keakuratan data, dan penataan data agar siap pakai.",
      "skills.s6Extra":
        "Menjaga konsistensi format input, mendeteksi duplikasi atau kesalahan penulisan, dan memverifikasi kelengkapan data.",
      "skills.ss1Title": "Disiplin &amp; Tepat Waktu",
      "skills.ss1Desc":
        "Konsisten menjaga jadwal kerja, ketepatan tenggat waktu, dan kepatuhan pada prosedur tim.",
      "skills.ss1Extra":
        "Terbiasa menjaga ritme kerja teratur sejak masa organisasi Taekwondo dan perkuliahan dengan capaian IPK 3,87.",
      "skills.ss2Title": "Kerja Tim &amp; Komunikasi",
      "skills.ss2Desc":
        "Terbiasa berkoordinasi dengan rekan kerja secara sopan, jelas, dan kooperatif.",
      "skills.ss2Extra":
        "Mampu menyampaikan perkembangan pekerjaan secara ringkas serta menjadi penghubung antara tim operasional dan teknis.",
      "skills.ss3Title": "Cepat Belajar &amp; Adaptif",
      "skills.ss3Desc":
        "Mudah menyesuaikan diri dengan sistem kerja baru, perangkat lunak perusahaan, dan arahan atasan.",
      "skills.ss3Extra":
        "Siap mempelajari SOP baru, tools ERP/administrasi perusahaan, maupun tugas lintas fungsi sesuai kebutuhan tim.",
      "skills.ss4Title": "Teliti &amp; Bertanggung Jawab",
      "skills.ss4Desc":
        "Memeriksa ulang setiap hasil pekerjaan untuk menjaga akurasi serta menyelesaikan tugas hingga tuntas.",
      "skills.ss4Extra":
        "Selalu melakukan pengecekan ulang angka, ejaan, dan kelengkapan dokumen sebelum diserahkan kepada atasan atau klien.",
      "contact.heading": "Kontak",
      "contact.intro":
        "Jika profil saya sesuai dengan kebutuhan tim Anda, silakan hubungi saya langsung melalui kontak di bawah ini atau kirim pesan singkat.",
      "contact.waLbl": "WhatsApp / Telepon",
      "contact.copy": "Salin",
      "contact.addrLbl": "Domisili",
      "contact.webLbl": "Portofolio Online",
      "contact.tplInterview": "Undangan Interview",
      "contact.tplAdmin": "Lowongan Admin",
      "contact.tplIt": "Lowongan IT / Data",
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
      "nav.certificates": "Certificates",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "nav.print": "Print CV",
      "hero.kicker": "East Jakarta · Open for full-time opportunities",
      "hero.role": "B.Sc. in Informatics Fresh Graduate · Office Administration (OTKP)",
      "hero.summary":
        "Informatics graduate from Bina Sarana Informatika University (GPA 3.87/4.00) with a vocational background in Office Automation &amp; Governance (OTKP). Skilled in office administration, data processing, and foundational programming and databases for orderly, efficient operations.",
      "hero.wa": "WhatsApp · 0822-9894-9954",
      "hero.email": "Copy Email",
      "hero.download": "Download CV (PDF)",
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
      "roles.title": "Select a role to see how I fit:",
      "roles.admin": "Admin Staff",
      "roles.data": "Data Processing",
      "roles.doc": "Document Control",
      "roles.it": "IT &amp; Database",
      "roles.cta": "Inquire for this role →",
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
      "cert.heading": "Certifications",
      "cert.railNote":
        "National competency certification, international networking license, and English proficiency earned during university.",
      "cert.c1Date": "Sep 15, 2025",
      "cert.c1Title": "Competency Certificate — Program Analyst",
      "cert.c1Meta": "No. 62010 2514 0004907 2025 · Valid 3 years",
      "cert.c1Desc":
        "National software development certification by BNSP covering 10 competency units: SQL, database access, programming algorithms, code documentation, debugging, code review, and unit &amp; integration testing.",
      "cert.c2Date": "Aug 9, 2025",
      "cert.c2Meta": "ID: 2508NA3073 · Valid 3 years",
      "cert.c2Desc":
        "Official international networking certification by Mikrotīkls SIA validating core network configuration, routing, firewall, and MikroTik RouterOS management.",
      "cert.c3Issuer": "UBSI Language Center",
      "cert.c3Date": "Mar 1, 2026",
      "cert.c3Title": "TOEFL Prediction Test — Score 577",
      "cert.c3Meta": "Listening 53 · Structure 60 · Reading 60",
      "cert.c3Desc":
        "Assesses academic and professional English proficiency with a total score of 577, demonstrating strong written grammar and reading comprehension.",
      "cert.previewBtn": "View Certificate",
      "cert.downloadBtn": "Download PDF",
      "cert.verifyBtn": "Verify ↗",
      "cert.openTab": "Open in New Tab ↗",
      "skills.heading": "Skills",
      "skills.all": "All",
      "skills.admin": "Administration",
      "skills.tech": "Tech &amp; Data",
      "skills.soft": "Soft Skills",
      "skills.s1Title": "Administration &amp; Archiving",
      "skills.s1Desc":
        "Managing incoming/outgoing documents, physical and digital filing, and maintaining organized office records.",
      "skills.s1Extra":
        "Ready to manage letter numbering, chronological/alphabetical indexing, and searchable digital folders.",
      "skills.s2Title": "Correspondence &amp; Letters",
      "skills.s2Desc":
        "Drafting official letters, internal memos, and formal written communication to office standards.",
      "skills.s2Extra":
        "Experienced in official letter formatting, professional business emails, certificates, and meeting minutes.",
      "skills.s3Title": "Microsoft Word, Excel, PowerPoint",
      "skills.s3Desc":
        "Formatting structured Word documents, processing data &amp; tables in Excel, and building clear PowerPoint decks.",
      "skills.s3Extra":
        "Mail merge &amp; report styling in Word, structured Excel formulas/recaps, and concise presentation slides.",
      "skills.s4Title": "Report Preparation",
      "skills.s4Desc":
        "Summarizing operational data and notes into concise, well-structured periodic reports.",
      "skills.s4Extra":
        "Accustomed to compiling daily/monthly summaries with clear key takeaways for management review.",
      "skills.s5Title": "Programming &amp; Database Basics",
      "skills.s5Desc":
        "Understanding programming logic, relational table structures, and foundational database management.",
      "skills.s5Extra":
        "Understands basic SQL/table relations, information system flows, and quickly learns internal company software.",
      "skills.s6Title": "Data Processing &amp; Entry",
      "skills.s6Desc":
        "Accurate data entry, verification for record consistency, and structured data organization.",
      "skills.s6Extra":
        "Maintains consistent formatting, spots duplicates or typos early, and verifies data completeness.",
      "skills.ss1Title": "Discipline &amp; Punctuality",
      "skills.ss1Desc":
        "Consistently respects work schedules, deadlines, and team operating procedures.",
      "skills.ss1Extra":
        "Built consistent work habits through Taekwondo training and maintaining a 3.87 GPA.",
      "skills.ss2Title": "Teamwork &amp; Communication",
      "skills.ss2Desc":
        "Experienced in coordinating across teams with clear, polite, and cooperative communication.",
      "skills.ss2Extra":
        "Communicates progress concisely and bridges daily workflows between operational and technical staff.",
      "skills.ss3Title": "Fast Learner &amp; Adaptable",
      "skills.ss3Desc":
        "Adapts readily to new workflows, internal software tools, and supervisor guidance.",
      "skills.ss3Extra":
        "Ready to learn company SOPs, administrative/ERP tools, or cross-functional tasks as needed.",
      "skills.ss4Title": "Detail-Oriented &amp; Responsible",
      "skills.ss4Desc":
        "Double-checks work for accuracy and follows every assignment through to completion.",
      "skills.ss4Extra":
        "Always reviews numbers, spelling, and document completeness before final submission.",
      "contact.heading": "Contact",
      "contact.intro":
        "If my profile matches what your team is looking for, please reach out directly or send a short message below.",
      "contact.waLbl": "WhatsApp / Phone",
      "contact.copy": "Copy",
      "contact.addrLbl": "Location",
      "contact.webLbl": "Online Portfolio",
      "contact.tplInterview": "Interview Invite",
      "contact.tplAdmin": "Admin Role",
      "contact.tplIt": "IT / Data Role",
      "contact.nameLbl": "Your Name / HR",
      "contact.companyLbl": "Company (Optional)",
      "contact.msgLbl": "Message",
      "contact.sendWa": "Send via WhatsApp",
      "contact.sendEmail": "Send via Email",
      "footer.top": "Back to top",
    },
  };

  const ROLE_DATA = {
    id: {
      admin: {
        summary:
          "Berbekal pendidikan SMK OTKP dan ketelitian tinggi, saya siap menangani administrasi harian, surat-menyurat resmi, jadwal/notulensi, serta penyusunan laporan operasional dengan Microsoft Office.",
        tags: ["Korespondensi", "Microsoft Word & Excel", "Penyusunan Laporan"],
        message:
          "Halo Muhammad Dhafa Mahardhika, kami tertarik membahas posisi Staff Administrasi untuk Anda.",
      },
      data: {
        summary:
          "Menggabungkan kebiasaan input data yang teliti dengan logika basis data dari S1 Informatika (IPK 3,87) untuk memastikan entri, validasi, dan rekap data berjalan cepat tanpa duplikasi.",
        tags: ["Input & Validasi Data", "Excel Terstruktur", "Ketelitian Tinggi"],
        message:
          "Halo Muhammad Dhafa Mahardhika, kami memiliki kebutuhan untuk posisi Pengolahan / Input Data dan ingin berdiskusi.",
      },
      doc: {
        summary:
          "Terlatih dalam tata kelola kearsipan fisik maupun digital, penomoran dokumen, serta klasifikasi berkas agar mudah ditelusuri kapan saja dibutuhkan tim atau audit.",
        tags: ["Kearsipan Digital", "Tata Naskah", "Kontrol Dokumen"],
        message:
          "Halo Muhammad Dhafa Mahardhika, kami sedang mencari kandidat Document Control dan melihat latar belakang OTKP Anda sesuai.",
      },
      it: {
        summary:
          "Sebagai lulusan S1 Informatika dengan sertifikasi BNSP Analis Program (SQL & basis data) dan MikroTik MTCNA, saya memahami dasar pemrograman, jaringan, dan sistem informasi untuk mendukung kebutuhan teknis tim.",
        tags: ["BNSP Analis Program", "MikroTik MTCNA", "SQL & Basis Data"],
        message:
          "Halo Muhammad Dhafa Mahardhika, kami membuka kesempatan untuk posisi IT / Database Support dan melihat sertifikasi BNSP & MTCNA Anda sangat relevan.",
      },
    },
    en: {
      admin: {
        summary:
          "With vocational OTKP training and strong attention to detail, I am ready to handle daily office administration, formal correspondence, scheduling, and operational reporting using Microsoft Office.",
        tags: ["Correspondence", "Word & Excel", "Reporting"],
        message:
          "Hello Muhammad Dhafa Mahardhika, we would like to discuss an Administrative Staff opportunity with you.",
      },
      data: {
        summary:
          "Combining meticulous data entry habits with Informatics database logic (3.87 GPA) to ensure fast, accurate, and duplicate-free data processing and recaps.",
        tags: ["Data Entry & QA", "Structured Excel", "High Accuracy"],
        message:
          "Hello Muhammad Dhafa Mahardhika, we have an opening for a Data Processing / Entry role and would like to connect.",
      },
      doc: {
        summary:
          "Trained in physical and digital archiving, document numbering, and systematic indexing so records remain well-organized and easy to retrieve.",
        tags: ["Digital Archiving", "Document Standards", "Filing Control"],
        message:
          "Hello Muhammad Dhafa Mahardhika, we are hiring for Document Control and find your OTKP background relevant.",
      },
      it: {
        summary:
          "As a Bachelor of Informatics graduate holding BNSP Program Analyst (SQL & databases) and MikroTik MTCNA certifications, I bring verified foundations in programming, networking, and IT support.",
        tags: ["BNSP Program Analyst", "MikroTik MTCNA", "SQL & Databases"],
        message:
          "Hello Muhammad Dhafa Mahardhika, we have an IT / Database Support opening and find your BNSP & MTCNA certifications very relevant.",
      },
    },
  };

  const CERT_DATA = {
    id: {
      bnsp: {
        issuer: "BNSP · LSP Universitas Bina Sarana Informatika",
        title: "Sertifikat Kompetensi — Analis Program (Program Analyst)",
        meta: "No. 62010 2514 0004907 2025 · No. Reg. TIK.1241.03662 2025 · Terbit 15 September 2025 (Berlaku 3 tahun)",
        desc: "Diterbitkan atas nama Badan Nasional Sertifikasi Profesi (BNSP) pada bidang Pengembang Perangkat Lunak dengan 10 unit kompetensi teruji:",
        points: [
          "Menganalisis Skalabilitas Perangkat Lunak",
          "Menggunakan SQL",
          "Menerapkan Akses Basis Data",
          "Mengimplementasikan Algoritma Pemrograman",
          "Membuat Dokumen Kode Program",
          "Melakukan Debugging",
          "Melakukan Profiling Program",
          "Menerapkan Code Review",
          "Melaksanakan Pengujian Unit Program",
          "Melaksanakan Pengujian Integrasi Program",
        ],
        file: "Sertifikat/Analis%20Program.pdf",
        downloadName: "Sertifikat-BNSP-Analis-Program.pdf",
      },
      mtcna: {
        issuer: "Mikrotīkls SIA (Riga, Latvia)",
        title: "MikroTik Certified Network Associate (MTCNA)",
        meta: "Nomor Sertifikat: 2508NA3073 · Terbit 9 Agustus 2025 (Berlaku 3 tahun) · Verifikasi: mikrotik.com/certificates",
        desc: "Sertifikasi resmi tingkat internasional yang menyatakan kompetensi dalam konfigurasi serta administrasi jaringan menggunakan RouterOS:",
        points: [
          "Konfigurasi dasar RouterOS & akses jaringan",
          "Routing statis & manajemen IP addressing",
          "Firewall filter, NAT, dan keamanan dasar jaringan",
          "Manajemen bandwidth (QoS), DHCP, dan wireless dasar",
        ],
        file: "Sertifikat/MTCNA.pdf",
        downloadName: "Sertifikat-MTCNA-Muhammad-Dhafa.pdf",
      },
      toefl: {
        issuer: "Lembaga Bahasa Universitas Bina Sarana Informatika",
        title: "TOEFL Prediction Test — Skor Total 577",
        meta: "Terbit 1 Maret 2026 · Jakarta · Ditandatangani Kepala Lembaga Bahasa UBSI",
        desc: "Hasil evaluasi kemampuan bahasa Inggris akademik dan profesional dengan rincian skor per bagian:",
        points: [
          "Listening Comprehension: 53",
          "Structure and Written Expression: 60",
          "Reading Comprehension: 60",
          "Total Score: 577",
        ],
        file: "Sertifikat/SertifikatDigitalBahasa_20261026_102324.pdf",
        downloadName: "Sertifikat-TOEFL-577-Muhammad-Dhafa.pdf",
      },
    },
    en: {
      bnsp: {
        issuer: "BNSP · LSP Universitas Bina Sarana Informatika",
        title: "Certificate of Competence — Program Analyst",
        meta: "No. 62010 2514 0004907 2025 · Reg. No. TIK.1241.03662 2025 · Issued Sep 15, 2025 (Valid 3 years)",
        desc: "Issued on behalf of the Indonesian Professional Certification Authority (BNSP) in Software Development covering 10 verified competency units:",
        points: [
          "Analyze Software Scalability",
          "Use SQL",
          "Implement Database Access",
          "Implement Programming Algorithms",
          "Create Program Code Documentation",
          "Perform Debugging",
          "Perform Program Profiling",
          "Apply Code Review",
          "Execute Program Unit Testing",
          "Execute Program Integration Testing",
        ],
        file: "Sertifikat/Analis%20Program.pdf",
        downloadName: "Sertifikat-BNSP-Analis-Program.pdf",
      },
      mtcna: {
        issuer: "Mikrotīkls SIA (Riga, Latvia)",
        title: "MikroTik Certified Network Associate (MTCNA)",
        meta: "Certificate No: 2508NA3073 · Issued Aug 9, 2025 (Valid 3 years) · Verify: mikrotik.com/certificates",
        desc: "Official international networking certification validating practical competency in RouterOS setup and network administration:",
        points: [
          "Basic RouterOS configuration & network access",
          "Static routing & IP addressing management",
          "Firewall filtering, NAT & foundational security",
          "Bandwidth management (QoS), DHCP & basic wireless",
        ],
        file: "Sertifikat/MTCNA.pdf",
        downloadName: "Sertifikat-MTCNA-Muhammad-Dhafa.pdf",
      },
      toefl: {
        issuer: "Language Center — Bina Sarana Informatika University",
        title: "TOEFL Prediction Test — Total Score 577",
        meta: "Issued March 1, 2026 · Jakarta · Certified by Head of UBSI Language Center",
        desc: "Evaluation of academic and professional English proficiency with detailed section scores:",
        points: [
          "Listening Comprehension: 53",
          "Structure and Written Expression: 60",
          "Reading Comprehension: 60",
          "Total Score: 577",
        ],
        file: "Sertifikat/SertifikatDigitalBahasa_20261026_102324.pdf",
        downloadName: "Sertifikat-TOEFL-577-Muhammad-Dhafa.pdf",
      },
    },
  };

  const QUICK_TEMPLATES = {
    id: {
      interview:
        "Halo Muhammad Dhafa Mahardhika, kami tertarik dengan profil Anda dan ingin mengundang Anda untuk mengikuti sesi wawancara.",
      admin:
        "Halo Muhammad Dhafa Mahardhika, kami memiliki kebutuhan untuk posisi Staff Administrasi / Document Control dan ingin mendiskusikan kualifikasi Anda.",
      it:
        "Halo Muhammad Dhafa Mahardhika, kami sedang membuka posisi Data Entry / IT Support dan melihat latar belakang S1 Informatika Anda sangat relevan.",
    },
    en: {
      interview:
        "Hello Muhammad Dhafa Mahardhika, we are impressed with your profile and would like to invite you for an interview.",
      admin:
        "Hello Muhammad Dhafa Mahardhika, we have an opening for an Administrative Staff / Document Control role and would like to connect.",
      it:
        "Hello Muhammad Dhafa Mahardhika, we are hiring for a Data / IT Support role and find your Informatics background very relevant.",
    },
  };

  let currentLang = localStorage.getItem("portfolio_lang") || "id";
  let currentRole = "admin";
  let currentFilter = "all";
  const root = document.documentElement;
  const toastEl = document.getElementById("toast");
  const themeBtn = document.getElementById("theme-toggle");
  const progressEl = document.getElementById("scroll-progress");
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

  function updateThemeButtonMeta() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    const label =
      currentLang === "id"
        ? isDark
          ? "Mode Gelap (klik untuk Mode Terang)"
          : "Mode Terang (klik untuk Mode Gelap)"
        : isDark
        ? "Dark Mode (click for Light Mode)"
        : "Light Mode (click for Dark Mode)";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }

  function renderRolePanel(roleKey) {
    currentRole = ROLE_DATA[currentLang][roleKey] ? roleKey : "admin";
    const data = ROLE_DATA[currentLang][currentRole];
    const summaryEl = document.getElementById("role-summary");
    const tagsEl = document.getElementById("role-tags");

    document.querySelectorAll(".role-tab").forEach((tab) => {
      const active = tab.getAttribute("data-role") === currentRole;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (summaryEl) summaryEl.textContent = data.summary;
    if (tagsEl) {
      tagsEl.innerHTML = "";
      data.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.className = "role-tag";
        span.textContent = tag;
        tagsEl.appendChild(span);
      });
    }
  }

  function updateSkillsCounter(visibleCount, totalCount) {
    const counterEl = document.getElementById("skills-counter");
    if (!counterEl) return;
    counterEl.textContent =
      currentLang === "id"
        ? `Menampilkan ${visibleCount} dari ${totalCount} keahlian (klik untuk detail)`
        : `Showing ${visibleCount} of ${totalCount} skills (click for details)`;
  }

  function applySkillFilter(filter) {
    currentFilter = filter || "all";
    const filterBtns = document.querySelectorAll(".tab-btn");
    const skillItems = document.querySelectorAll(".skill-item");

    filterBtns.forEach((item) => {
      const active = item.getAttribute("data-filter") === currentFilter;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });

    let visibleCount = 0;
    skillItems.forEach((item) => {
      const cat = item.getAttribute("data-category");
      const show = currentFilter === "all" || cat === currentFilter;
      item.classList.toggle("is-hidden", !show);
      if (show) visibleCount += 1;
    });

    updateSkillsCounter(visibleCount, skillItems.length);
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

    updateThemeButtonMeta();
    renderRolePanel(currentRole);
    applySkillFilter(currentFilter);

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
    updateThemeButtonMeta();
  }

  // Init theme & language
  applyTheme(localStorage.getItem("portfolio_theme") || "light");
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

  // Role Fit Explorer interactions
  document.querySelectorAll(".role-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      renderRolePanel(tab.getAttribute("data-role"));
    });
  });

  const roleApplyBtn = document.getElementById("role-apply-btn");
  if (roleApplyBtn) {
    roleApplyBtn.addEventListener("click", () => {
      const msgInput = document.getElementById("sender-message");
      const contactSection = document.getElementById("kontak");
      if (msgInput && ROLE_DATA[currentLang][currentRole]) {
        msgInput.value = ROLE_DATA[currentLang][currentRole].message;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      setTimeout(() => {
        const nameInput = document.getElementById("sender-name");
        if (nameInput) nameInput.focus();
      }, 450);
    });
  }

  // Skills filter & expandable items
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applySkillFilter(btn.getAttribute("data-filter"));
    });
  });

  document.querySelectorAll(".skill-item").forEach((item) => {
    function toggleSkill() {
      const isOpen = item.classList.toggle("is-open");
      item.setAttribute("aria-expanded", String(isOpen));
      const ind = item.querySelector(".skill-toggle-ind");
      if (ind) ind.textContent = isOpen ? "−" : "+";
    }

    item.addEventListener("click", toggleSkill);
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleSkill();
      }
    });
  });

  // Generic copy buttons (Email & WhatsApp)
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy") || "";
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
      } catch (_err) {
        const tmp = document.createElement("input");
        tmp.value = val;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(
        currentLang === "id" ? `Disalin: ${val}` : `Copied: ${val}`
      );
    });
  });

  // Download CV feedback toast
  const downloadBtn = document.getElementById("download-cv-btn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      showToast(
        currentLang === "id" ? "Mengunduh CV (PDF)..." : "Downloading CV (PDF)..."
      );
    });
  }

  // Print CV
  document.querySelectorAll(".print-trigger").forEach((btn) => {
    btn.addEventListener("click", () => window.print());
  });

  // Certificate Preview Modal
  const certModal = document.getElementById("cert-modal");
  const certCloseBtn = document.getElementById("cert-modal-close");
  const certBackdrop = document.getElementById("cert-modal-backdrop");
  const certFrame = document.getElementById("modal-cert-frame");

  function openCertModal(certKey) {
    if (!certModal || !CERT_DATA[currentLang][certKey]) return;
    const item = CERT_DATA[currentLang][certKey];

    const issuerEl = document.getElementById("modal-cert-issuer");
    const titleEl = document.getElementById("modal-cert-title");
    const metaEl = document.getElementById("modal-cert-meta");
    const descEl = document.getElementById("modal-cert-desc");
    const pointsEl = document.getElementById("modal-cert-points");
    const openEl = document.getElementById("modal-cert-open");
    const dlEl = document.getElementById("modal-cert-download");

    if (issuerEl) issuerEl.textContent = item.issuer;
    if (titleEl) titleEl.textContent = item.title;
    if (metaEl) metaEl.textContent = item.meta;
    if (descEl) descEl.textContent = item.desc;
    if (pointsEl) {
      pointsEl.innerHTML = "";
      item.points.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        pointsEl.appendChild(li);
      });
    }
    if (openEl) openEl.setAttribute("href", item.file);
    if (dlEl) {
      dlEl.setAttribute("href", item.file);
      dlEl.setAttribute("download", item.downloadName);
    }
    if (certFrame) {
      certFrame.setAttribute("src", `${item.file}#view=FitH`);
    }

    certModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (certCloseBtn) certCloseBtn.focus();
  }

  function closeCertModal() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.style.overflow = "";
    if (certFrame) certFrame.setAttribute("src", "about:blank");
  }

  document.querySelectorAll(".cert-preview-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCertModal(btn.getAttribute("data-cert"));
    });
  });

  if (certCloseBtn) certCloseBtn.addEventListener("click", closeCertModal);
  if (certBackdrop) certBackdrop.addEventListener("click", closeCertModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCertModal();
  });

  // Quick message template chips
  const msgTextarea = document.getElementById("sender-message");
  const tplBtns = document.querySelectorAll(".tpl-btn");
  tplBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-tpl");
      tplBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (msgTextarea && QUICK_TEMPLATES[currentLang][key]) {
        msgTextarea.value = QUICK_TEMPLATES[currentLang][key];
        msgTextarea.focus();
      }
    });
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

  // Active nav link & scroll progress bar
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".site-nav a");
  window.addEventListener(
    "scroll",
    () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
        progressEl.style.width = `${pct}%`;
      }

      if (sections.length && navLinks.length) {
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
      }
    },
    { passive: true }
  );
})();
