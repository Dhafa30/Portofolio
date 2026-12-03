(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const EMAIL = 'mdhafam3004@gmail.com', WA = '6282298949954';

  /* ---------- Terjemahan ---------- */
  const T = {
    id: {
      skip:'Lewati ke konten utama','nav.profile':'Profil','nav.education':'Pendidikan','nav.skills':'Keahlian','nav.contact':'Kontak','nav.print':'Cetak CV',
      'hero.status':'Terbuka untuk kerja','hero.kicker':'Jakarta Timur · Terbuka untuk peluang kerja penuh waktu','hero.role':'Fresh Graduate S1 Informatika · Administrasi Perkantoran (OTKP)',
      'hero.looking':'Siap sebagai',
      'hero.summary':'Lulusan S1 Informatika Universitas Bina Sarana Informatika (IPK 3,87/4,00) dengan latar belakang SMK Otomatisasi dan Tata Kelola Perkantoran. Menguasai dasar administrasi perkantoran, pengolahan data, serta pemrograman dan basis data dasar untuk mendukung operasional kerja yang rapi dan efisien.',
      'hero.wa':'WhatsApp · 0822-9894-9954','hero.email':'Salin Email','hero.print':'Simpan PDF',
      'stats.gpa':'IPK dari 4,00','stats.years':'Tahun studi S1','stats.skills':'Keahlian','stats.edu':'Jenjang kejuruan & tinggi',
      'profile.heading':'Profil & Data Diri',
      'profile.p1':'Saya memadukan keterampilan administratif dari pendidikan kejuruan OTKP dengan pemahaman sistem informasi dari program studi S1 Informatika. Terbiasa bekerja dengan teliti dalam pengarsipan dokumen, korespondensi surat-menyurat, entri dan pengolahan data, serta penyusunan laporan.',
      'profile.p2':'Di luar akademik, keaktifan saya di ekstrakurikuler Taekwondo membentuk kedisiplinan, ketepatan waktu, dan kerja sama tim yang baik. Saya siap beradaptasi cepat dengan budaya dan alur kerja perusahaan.',
      'profile.dobLbl':'Tempat, Tanggal Lahir','profile.dobVal':'Jakarta, 30 November 2004','profile.phoneLbl':'Telepon / WhatsApp','profile.addrLbl':'Alamat','profile.rolesLbl':'Posisi yang Diminati',
      'role.1':'Staff Administrasi','role.2':'Pengolahan & Input Data','role.3':'Document Control','role.4':'IT Support',
      'edu.heading':'Pendidikan & Organisasi','edu.gpa':'IPK 3,87 / 4,00','edu.ubsiSub':'S1 Informatika',
      'edu.ubsiDesc':'Mempelajari dasar pemrograman, perancangan basis data, pengolahan data, serta pemecahan masalah berbasis teknologi informasi.',
      'edu.smkYear':'Lulus 2022','edu.smkSub':'Otomatisasi dan Tata Kelola Perkantoran (OTKP)',
      'edu.smkDesc':'Fokus pada administrasi perkantoran, kearsipan, korespondensi surat-menyurat, penyusunan laporan, serta aplikasi Microsoft Office.',
      'edu.smpYear':'Lulus 2019','edu.sdYear':'Lulus 2016','edu.orgHeading':'Pengalaman Organisasi','edu.orgTitle':'Ekstrakurikuler Taekwondo – SMK Jakarta Timur 1',
      'edu.orgDesc':'Melatih kedisiplinan, ketahanan fisik, sportivitas, dan kerja sama tim melalui latihan rutin serta kegiatan organisasi sekolah.',
      'skills.heading':'Keahlian','skills.all':'Semua','skills.admin':'Administrasi','skills.tech':'Teknologi & Data','skills.soft':'Soft Skills','skills.hint':'Ketuk kartu untuk melihat detail.',
      'skills.s1Title':'Administrasi & Kearsipan','skills.s1Desc':'Pengelolaan dokumen masuk/keluar, pengelompokan arsip fisik maupun digital, serta kerapian dokumentasi kantor.',
      'skills.s2Title':'Korespondensi & Surat-menyurat','skills.s2Desc':'Penyusunan surat dinas, memo internal, dan komunikasi tertulis formal sesuai tata naskah perkantoran.',
      'skills.s3Title':'Microsoft Word, Excel, PowerPoint','skills.s3Desc':'Pemformatan dokumen di Word, pengolahan data & tabel di Excel, serta pembuatan materi presentasi di PowerPoint.',
      'skills.s4Title':'Penyusunan Laporan','skills.s4Desc':'Merangkum data dan catatan operasional menjadi laporan berkala yang jelas dan mudah ditinjau.',
      'skills.s5Title':'Dasar Pemrograman & Basis Data','skills.s5Desc':'Memahami logika pemrograman, struktur tabel relasional, dan pengelolaan dasar basis data dari studi S1 Informatika.',
      'skills.s6Title':'Pengolahan & Input Data','skills.s6Desc':'Entri data dengan ketelitian tinggi, pemeriksaan ulang keakuratan data, dan penataan data agar siap pakai.',
      'skills.ss1Title':'Disiplin & Tepat Waktu','skills.ss1Desc':'Konsisten menjaga jadwal kerja, ketepatan tenggat waktu, dan kepatuhan pada prosedur tim.',
      'skills.ss2Title':'Kerja Tim & Komunikasi','skills.ss2Desc':'Terbiasa berkoordinasi dengan rekan kerja secara sopan, jelas, dan kooperatif.',
      'skills.ss3Title':'Cepat Belajar & Adaptif','skills.ss3Desc':'Mudah menyesuaikan diri dengan sistem kerja baru, perangkat lunak perusahaan, dan arahan atasan.',
      'skills.ss4Title':'Teliti & Bertanggung Jawab','skills.ss4Desc':'Memeriksa ulang setiap hasil pekerjaan untuk menjaga akurasi serta menyelesaikan tugas hingga tuntas.',
      'contact.heading':'Kontak','contact.intro':'Jika profil saya sesuai dengan kebutuhan tim Anda, silakan hubungi saya langsung melalui kontak di bawah ini atau kirim pesan singkat.',
      'contact.waLbl':'WhatsApp / Telepon','contact.copy':'Salin','contact.addrLbl':'Domisili','contact.webLbl':'Portofolio Online',
      'contact.nameLbl':'Nama / HRD','contact.companyLbl':'Perusahaan (Opsional)','contact.msgLbl':'Pesan',
      'contact.namePh':'Nama Anda','contact.companyPh':'Nama perusahaan','contact.msgPh':'Tuliskan detail posisi atau jadwal wawancara...',
      'contact.sendWa':'Kirim via WhatsApp','contact.sendEmail':'Kirim via Email','footer.top':'Kembali ke atas','dock.email':'Email','dock.pdf':'PDF',
      'js.dark':'Mode gelap aktif','js.light':'Mode terang aktif','js.copied':'Email disalin ✓','js.copyFail':'Gagal menyalin, salin manual ya','js.fill':'Mohon isi nama dan pesan dulu',
      typed:['Staff Administrasi','Input & Pengolahan Data','Document Control','IT Support']
    },
    en: {
      skip:'Skip to main content','nav.profile':'Profile','nav.education':'Education','nav.skills':'Skills','nav.contact':'Contact','nav.print':'Print CV',
      'hero.status':'Open to work','hero.kicker':'East Jakarta · Open to full-time opportunities','hero.role':'Informatics Graduate (B.Sc.) · Office Administration (OTKP)',
      'hero.looking':'Ready as',
      'hero.summary':'Informatics graduate of Universitas Bina Sarana Informatika (GPA 3.87/4.00) with a vocational background in Office Automation and Management. Skilled in office administration, data processing, and basic programming and databases to support neat, efficient operations.',
      'hero.wa':'WhatsApp · 0822-9894-9954','hero.email':'Copy Email','hero.print':'Save as PDF',
      'stats.gpa':'GPA out of 4.00','stats.years':'Years of study','stats.skills':'Skills','stats.edu':'Vocational & university',
      'profile.heading':'Profile & Details',
      'profile.p1':'I combine administrative skills from vocational OTKP education with information systems knowledge from my Informatics degree. I work carefully in document filing, correspondence, data entry and processing, and report writing.',
      'profile.p2':'Outside academics, my involvement in Taekwondo built discipline, punctuality, and strong teamwork. I adapt quickly to company culture and workflow.',
      'profile.dobLbl':'Place, Date of Birth','profile.dobVal':'Jakarta, 30 November 2004','profile.phoneLbl':'Phone / WhatsApp','profile.addrLbl':'Address','profile.rolesLbl':'Positions of Interest',
      'role.1':'Administrative Staff','role.2':'Data Processing & Entry','role.3':'Document Control','role.4':'IT Support',
      'edu.heading':'Education & Organization','edu.gpa':'GPA 3.87 / 4.00','edu.ubsiSub':'B.Sc. in Informatics',
      'edu.ubsiDesc':'Studied programming fundamentals, database design, data processing, and IT-based problem solving.',
      'edu.smkYear':'Graduated 2022','edu.smkSub':'Office Automation and Management (OTKP)',
      'edu.smkDesc':'Focused on office administration, filing, correspondence, report writing, and Microsoft Office applications.',
      'edu.smpYear':'Graduated 2019','edu.sdYear':'Graduated 2016','edu.orgHeading':'Organizational Experience','edu.orgTitle':'Taekwondo Extracurricular – SMK Jakarta Timur 1',
      'edu.orgDesc':'Built discipline, physical endurance, sportsmanship, and teamwork through regular training and school organization activities.',
      'skills.heading':'Skills','skills.all':'All','skills.admin':'Administration','skills.tech':'Tech & Data','skills.soft':'Soft Skills','skills.hint':'Tap a card to see details.',
      'skills.s1Title':'Administration & Filing','skills.s1Desc':'Managing incoming/outgoing documents, organizing physical and digital archives, and keeping office documentation tidy.',
      'skills.s2Title':'Correspondence & Letters','skills.s2Desc':'Drafting official letters, internal memos, and formal written communication following office standards.',
      'skills.s3Title':'Microsoft Word, Excel, PowerPoint','skills.s3Desc':'Document formatting in Word, data & tables in Excel, and presentation materials in PowerPoint.',
      'skills.s4Title':'Report Writing','skills.s4Desc':'Summarizing data and operational notes into clear, easy-to-review periodic reports.',
      'skills.s5Title':'Programming & Database Basics','skills.s5Desc':'Understanding programming logic, relational table structure, and basic database management from my Informatics studies.',
      'skills.s6Title':'Data Processing & Entry','skills.s6Desc':'High-accuracy data entry, double-checking data, and organizing data so it is ready to use.',
      'skills.ss1Title':'Discipline & Punctuality','skills.ss1Desc':'Consistently keeping work schedules, meeting deadlines, and following team procedures.',
      'skills.ss2Title':'Teamwork & Communication','skills.ss2Desc':'Used to coordinating with colleagues politely, clearly, and cooperatively.',
      'skills.ss3Title':'Fast Learner & Adaptive','skills.ss3Desc':'Quickly adjusting to new work systems, company software, and supervisor guidance.',
      'skills.ss4Title':'Detail-Oriented & Responsible','skills.ss4Desc':'Re-checking every output for accuracy and seeing tasks through to completion.',
      'contact.heading':'Contact','contact.intro':'If my profile fits your team, feel free to reach me directly via the contacts below or send a short message.',
      'contact.waLbl':'WhatsApp / Phone','contact.copy':'Copy','contact.addrLbl':'Location','contact.webLbl':'Online Portfolio',
      'contact.nameLbl':'Name / HR','contact.companyLbl':'Company (Optional)','contact.msgLbl':'Message',
      'contact.namePh':'Your name','contact.companyPh':'Company name','contact.msgPh':'Describe the position or interview schedule...',
      'contact.sendWa':'Send via WhatsApp','contact.sendEmail':'Send via Email','footer.top':'Back to top','dock.email':'Email','dock.pdf':'PDF',
      'js.dark':'Dark mode on','js.light':'Light mode on','js.copied':'Email copied ✓','js.copyFail':'Copy failed, please copy manually','js.fill':'Please fill in name and message first',
      typed:['Administrative Staff','Data Entry & Processing','Document Control','IT Support']
    }
  };

  let lang = 'id';
  try { lang = localStorage.getItem('lang') || 'id'; } catch (e) {}
  const t = k => (T[lang] && T[lang][k] != null) ? T[lang][k] : k;

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------- Bahasa ---------- */
  function applyLang(l) {
    lang = l; document.documentElement.lang = l;
    $$('[data-i18n]').forEach(el => { const v = T[l][el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-i18n-ph]').forEach(el => { const v = T[l][el.dataset.i18nPh]; if (v) el.placeholder = v; });
    $$('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
    try { localStorage.setItem('lang', l); } catch (e) {}
    restartTyped();
  }
  $$('.lang-btn').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------- Tema ---------- */
  const root = document.documentElement;
  function setTheme(th, announce) {
    root.dataset.theme = th;
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = th === 'dark' ? '#0F1724' : '#FAF9F6';
    try { localStorage.setItem('theme', th); } catch (e) {}
    if (announce) toast(t(th === 'dark' ? 'js.dark' : 'js.light'));
  }
  let saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
  setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('#theme-toggle').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

  /* ---------- Menu mobile ---------- */
  const menuBtn = $('#mobile-menu-toggle'), nav = $('#nav-menu');
  const closeMenu = () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('a', nav).forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', e => { if (!nav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Efek ketik ---------- */
  let typeTimer;
  function restartTyped() {
    clearTimeout(typeTimer);
    const el = $('#typed'); const words = T[lang].typed; let w = 0, c = 0, del = false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = words[0]; return; }
    (function tick() {
      const word = words[w];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; typeTimer = setTimeout(tick, 1400); return; }
      if (del && c === 0) { del = false; w = (w + 1) % words.length; typeTimer = setTimeout(tick, 300); return; }
      c += del ? -1 : 1; typeTimer = setTimeout(tick, del ? 35 : 75);
    })();
  }

  /* ---------- Scroll: progress, header, dock, nav aktif ---------- */
  const progress = $('#progress'), header = $('.site-header'), dock = $('#dock');
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header.classList.toggle('scrolled', y > 8);
    // dock disembunyikan saat berada di bagian kontak / paling bawah
    const k = $('#kontak').getBoundingClientRect();
    dock.classList.toggle('hidden', k.top < innerHeight * 0.6);
    lastY = y; ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const links = $$('.site-nav a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- Reveal + timeline + counter ---------- */
  function countUp(el) {
    const to = parseFloat(el.dataset.to), dec = +el.dataset.dec, dur = 1200, t0 = performance.now();
    const fmt = n => n.toFixed(dec).replace('.', ',');
    (function f(now) {
      const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e); if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target.classList.contains('stats')) $$('.count', e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  $$('.reveal, .entry-row, .stats').forEach(el => io.observe(el));

  /* ---------- Filter & kartu keahlian ---------- */
  const cards = $$('.skill-item');
  $$('.tab-btn').forEach(btn => btn.addEventListener('click', () => {
    $$('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
    btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    const f = btn.dataset.filter; let i = 0;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.category === f;
      c.classList.toggle('hide', !show);
      c.classList.remove('pop');
      if (show) { c.style.animationDelay = (i++ * 60) + 'ms'; void c.offsetWidth; c.classList.add('pop'); }
    });
  }));
  function toggleCard(c) {
    const open = !c.classList.contains('open');
    cards.forEach(x => { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); });
    c.classList.toggle('open', open); c.setAttribute('aria-expanded', String(open));
  }
  cards.forEach(c => {
    c.addEventListener('click', () => toggleCard(c));
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCard(c); } });
  });

  /* ---------- Salin email ---------- */
  $$('.copy-email-btn').forEach(b => b.addEventListener('click', async () => {
    const email = b.dataset.email || EMAIL;
    try { await navigator.clipboard.writeText(email); toast(t('js.copied')); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = email; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(t('js.copied')); } catch (_) { toast(t('js.copyFail')); }
      ta.remove();
    }
    if (navigator.vibrate) navigator.vibrate(15);
  }));

  /* ---------- Cetak ---------- */
  $$('.print-trigger').forEach(b => b.addEventListener('click', () => { closeMenu(); window.print(); }));

  /* ---------- Form ---------- */
  const form = $('#recruiter-form'), msg = $('#sender-message'), cnt = $('#msg-count');
  msg.addEventListener('input', () => cnt.textContent = msg.value.length);
  function body() {
    const n = $('#sender-name').value.trim(), c = $('#sender-company').value.trim(), m = msg.value.trim();
    return { n, c, m };
  }
  form.addEventListener('submit', e => {
    e.preventDefault(); const { n, c, m } = body();
    if (!n || !m) return toast(t('js.fill'));
    const text = lang === 'en'
      ? `Hello Dhafa, I'm ${n}${c ? ' from ' + c : ''}.\n\n${m}`
      : `Halo Dhafa, saya ${n}${c ? ' dari ' + c : ''}.\n\n${m}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
  $('#send-email-form').addEventListener('click', () => {
    const { n, c, m } = body();
    if (!n || !m) return toast(t('js.fill'));
    const subject = lang === 'en' ? `Job opportunity${c ? ' - ' + c : ''}` : `Kesempatan kerja${c ? ' - ' + c : ''}`;
    const text = `${lang === 'en' ? 'Hello Dhafa' : 'Halo Dhafa'},\n\n${m}\n\n${n}${c ? '\n' + c : ''}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  });

  applyLang(lang);
})();