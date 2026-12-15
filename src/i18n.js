export const TRANSLATIONS = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      showcase: "Showcase",
      showcaseLong: "Interactive Architecture Showcase",
      lightTitle: "Switch to light mode",
      darkTitle: "Switch to dark mode",
    },
    hero: {
      eyebrow: ".NET 10 · React 19 · Next.js 16 · Azure · Enterprise AI & SAP RPA",
      role: "Senior Full-Stack Engineer · AI & Solutions Architect",
      summary:
        "15+ years of engineering leadership and 8+ years across IT, software development and technical instruction (1,500+ live hours) — architect of 5 production platforms (1,200+ APIs) at Pilz Türkiye plus 3 published open-source MCP & IDE tools.",
      ctaShowcase: "Architecture Showcase",
      ctaWork: "View My Work",
      cvEn: "CV (EN)",
      cvTr: "CV (TR)",
    },
    about: {
      kicker: "ABOUT ME",
      heading: "End-to-End Enterprise Architecture & AI Engineering",
      subheading: "Senior Full-Stack Engineer & AI Solutions Architect",
      p1Prefix: "With 8+ years across IT, software development and technical instruction and 15+ years in engineering, I architect and deliver enterprise systems end-to-end. At Pilz Türkiye, I built ",
      p1Mid1: " and ",
      p1Mid2: " backed by ",
      p1Mid3: " (central FIDO2/QR IdP & AI) and ",
      p1Suffix: " (on-prem SAP & Playwright RPA), spanning 1,200+ REST APIs, 215+ EF Core/SQL tables, 80%+ faster order-to-invoice, and 80%+ operational efficiency.",
      p2Prefix: "My work combines governed OpenAI + Anthropic Claude RAG & NL-to-SQL (~80% token savings, 75%+ faster technical response), Sovos/ISIS GİB e-Invoicing, and Azure cloud operations with three published open-source developer tools: ",
      coreHeading: "CORE ARCHITECTURE STACK",
      specHeading: "PRODUCTION SPECIALTIES",
    },
    experience: {
      kicker: "CAREER TIMELINE",
      heading: "Work Experience",
      subtitle:
        "From industrial project leadership to end-to-end enterprise full-stack and AI architecture",
      items: [
        {
          title: "Project Development Engineer",
          subtitle: "Senior Full-Stack & AI Solutions Architect",
          company: "Pilz Türkiye (Pilz GmbH & Co. KG)",
          location: "Istanbul, Türkiye",
          period: "Aug 2024 – Present",
          highlights: [
            "Architected and built 2 flagship enterprise platforms (PilzPortal, EvenTracer) plus 2 shared engines (InsightfulAI Identity/AI & WebRunner SAP RPA) and n8n NL-to-SQL workflows",
            "Engineered 1,200+ REST API endpoints, 9 autonomous background services, 199-flag RBAC, and passwordless FIDO2/WebAuthn + zero-app camera QR login",
            "Delivered Agentic AI & RAG orchestration (OpenAI GPT + Anthropic Claude) with hands-free iOS factory Voice AI and 3-stage AI lead enrichment cutting token spend by 80%",
            "Built hybrid SAP GUI (32-bit x86 COM Interop) & Playwright CRM RPA across 23 T-codes with Sovos GİB e-Invoicing, live TCMB auto-healing, and real-time SignalR hubs",
          ],
        },
        {
          title: "Full-Stack Software Engineering Instructor (.NET & React)",
          subtitle: "Cohort Instruction & Capstone Mentoring",
          company: "Üçüncü Binyıl Akademi",
          location: "Istanbul, Türkiye",
          period: "Aug 2023 – Aug 2024",
          highlights: [
            "Delivered 1,500+ hours of live full-stack software engineering instruction across 4 cohorts (150+ students and corporate groups)",
            "Taught C#, .NET Core, React, Next.js, SQL Server, Clean Architecture, REST API design, and modern AI-assisted software engineering",
            "Mentored end-to-end capstone full-stack architectures, code reviews, and production deployment practices",
          ],
        },
        {
          title: "Independent Full-Stack Developer & Technical Instructor",
          subtitle: "Web application development and mentoring",
          company: "Independent Engineering & Mentoring",
          location: "Remote",
          period: "Feb 2021 – Jul 2023",
          highlights: [
            "Built web applications with C#, ASP.NET Core, Entity Framework Core, React, TypeScript and SQL Server",
            "Mentored developers and led hands-on workshops in .NET and React",
          ],
        },
        {
          title: "Project Control, IT & ISO Systems Lead (2018–2020) · Senior Structural Supervision Engineer (2009–2018)",
          subtitle: null,
          company: "Behsaz Larzeh Melal Consulting Engineers",
          location: "Urmia, Iran",
          period: "Feb 2009 – Oct 2020",
          highlights: [
            "Led company-wide IT technical support, corporate website administration, ISO quality system implementation, documentation, and project controls (Mar 2018 – Oct 2020)",
            "Directed technical bidding, contract evaluation, and multi-disciplinary engineering supervision across large residential (496-unit) and hospital infrastructure projects (2009 – 2018)",
          ],
        },
      ],
    },
    projects: {
      kicker: "PORTFOLIO ARCHITECTURE",
      heading: "Featured Systems & Open-Source Products",
      subtitle:
        "Production enterprise platforms engineered end-to-end, paired with independently published SEP-1865 MCP Apps and IDE developer tools.",
      showcaseBtn: "Open Interactive Architecture Showcase",
      entHeading: "ENTERPRISE PRODUCTION SYSTEMS (2 FLAGSHIP PLATFORMS + 2 SHARED ENGINES)",
      entSub: "Pilz Türkiye · Production",
      ossHeading: "PUBLISHED OPEN-SOURCE PRODUCTS (2 SEP-1865 MCP APPS + 1 IDE EXTENSION)",
      ossSub: "GitHub · npm · PyPI · Official MCP Registry · Glama · VS Marketplace",
      visitSite: "Visit Live Site",
      liveSite: "Live Site",
      interactiveDemo: "Interactive Demo",
      enterprise: [
        {
          id: "pilzportal",
          tier: "FLAGSHIP PLATFORM #1",
          title: "PilzPortal — Enterprise Operations Platform",
          accessLabel: "Enterprise Private",
          description:
            "End-to-end B2B CRM, ERP, CPQ, Training Academy, and Sales BI platform uniting quoting guardrails, hands-free iOS factory voice AI, zero-signal offline PWA sync, 5-API fleet telemetry (Arvento, OPET, HGS), n8n NL-to-SQL chat, and automated SAP/Sovos GİB e-Invoicing.",
        },
        {
          id: "eventracer",
          tier: "FLAGSHIP PLATFORM #2",
          title: "EvenTracer — Multi-Tenant Event & BI SaaS",
          accessLabel: "Enterprise SaaS",
          description:
            "Multi-tenant exhibition, booth, dynamic SkiaSharp QR badge, and executive BI SaaS serving 11 industrial events, 2,525+ visitors, and 9,045 synced CRM accounts — featuring 3 drag-and-drop studios, personalized ElevenLabs AI voice QR campaigns, and dynamic 18-slide OpenXML PPTX decks.",
        },
        {
          id: "insightfulai",
          tier: "SHARED ENGINE #1",
          title: "InsightfulAI — Central Auth IdP & AI Layer",
          accessLabel: "Enterprise Microservice",
          description:
            "Central identity provider and shared multi-LLM microservice powering passwordless FIDO2 passkeys, phone-camera QR login, 199-flag department RBAC, shared OpenAI/Claude routing for EvenTracer, and an 18-document 5-language CE/ISO technical compliance auditor.",
        },
        {
          id: "webrunner",
          tier: "SHARED ENGINE #2",
          title: "WebRunner — On-Prem SAP & CRM RPA Engine",
          accessLabel: "Enterprise Core Engine",
          description:
            "Hybrid on-prem RPA engine bridging .NET 8 to 32-bit SAP GUI COM (SapHelper) and Playwright CRM bots, with live TCMB central bank FX auto-healing, hard-coded Gemini HIGH-risk financial approval locks, zero-redeploy SQL selector hotfixes, and reverse iPhone Web Push callbacks.",
        },
      ],
      openSource: [
        {
          id: "guardgit",
          badge: "SEP-1865 MCP App · TypeScript",
          metric: "Glama Grade A (92%) · 5/5 Tools A",
          title: "GuardGit MCP v1.0.3",
          description:
            "Published SEP-1865 MCP App & deterministic DevSecOps safety cockpit for Claude, Cursor, and Antigravity — blocking leaked secrets, diffing minified JSON semantically, and predicting merge conflicts without touching the working tree.",
          primaryLabel: "GitHub",
          secondaryLabel: "npm",
        },
        {
          id: "filedashboard",
          badge: "SEP-1865 MCP App · Python",
          metric: "PyPI · Glama Grade A (11/11 Tools A)",
          title: "FileDashboard MCP v1.0.0",
          description:
            "Privacy-first SEP-1865 MCP App and bilingual EN/TR local analytics web UI that masks sensitive personal data locally before AI analysis while running read-only DuckDB SQL, RapidFuzz cross-file reconciliation, and ML anomaly detection.",
          primaryLabel: "GitHub",
          secondaryLabel: "PyPI",
        },
        {
          id: "smartcommit",
          badge: "IDE Extension · 0 Runtime Deps",
          metric: "9,426 LOC · 10 LLMs",
          title: "Smart Commit Generator AI v1.7",
          description:
            "Zero-dependency IDE extension supporting 10 cloud and offline (Ollama) LLM providers, 18 Git & PR workflow commands, encrypted SecretStorage, strict Nonce-based CSP Webviews, and deterministic pre-commit checks.",
          primaryLabel: "VS Marketplace",
          secondaryLabel: "Open VSX",
        },
      ],
    },
    skills: {
      kicker: "CAPABILITIES & SCALE",
      heading: "Skills & Production Proof",
      stats: [
        "Enterprise Production Systems",
        "Published Open-Source Tools",
        "Users & Visitors Served",
        "Production API Endpoints",
      ],
      categories: ["Frontend & PWA", "Backend, Data & AI", "Architecture, Auth & RPA"],
    },
    contact: {
      kicker: "GET IN TOUCH",
      heading: "Let's Connect",
      subtitle:
        "Open to Senior / Full-Stack .NET, Solutions Architecture, and Applied AI Engineering roles in Istanbul or visa-sponsored relocation across EU, UK, Ireland, UAE & USA.",
      showcaseTitle: "Interactive Architecture Showcase",
      showcaseDesc: "Open with an invite code or request instant pass",
      emailTitle: "Email",
      whatsappTitle: "WhatsApp",
      whatsappDesc: "@hessam.mamagani · Quick response",
      linkedinTitle: "LinkedIn",
      githubTitle: "GitHub",
      loc: "Istanbul, Türkiye",
      reloc: "Open to Istanbul & Visa-Sponsored Relocation (EU / UK / IE / UAE / US)",
    },
    footer: {
      role: "Senior Full-Stack Engineer · AI & Solutions Architect",
      rights: "All rights reserved.",
    },
  },
  tr: {
    nav: {
      about: "Hakkımda",
      experience: "Deneyim",
      projects: "Projeler",
      skills: "Yetkinlikler",
      contact: "İletişim",
      showcase: "Sunum",
      showcaseLong: "Etkileşimli Mimari Sunumu",
      lightTitle: "Açık temaya geç",
      darkTitle: "Koyu temaya geç",
    },
    hero: {
      eyebrow: ".NET 10 · React 19 · Next.js 16 · Azure · Kurumsal YZ ve SAP RPA",
      role: "Kıdemli Full-Stack Yazılım Mühendisi · Yapay Zeka ve Çözüm Mimarı",
      summary:
        "15+ yıllık mühendislik liderliği ve BT, yazılım geliştirme ve teknik eğitmenlik alanlarında 8+ yıllık deneyim (1.500+ saat canlı eğitim) — Pilz Türkiye'de 5 canlı kurumsal platform (1.200+ API) ve yayında olan 3 açık kaynak MCP ve IDE geliştirici ürünü.",
      ctaShowcase: "Mimari Sunumu Aç",
      ctaWork: "Projeleri İncele",
      cvEn: "CV (EN)",
      cvTr: "CV (TR)",
    },
    about: {
      kicker: "HAKKIMDA",
      heading: "Uçtan Uca Kurumsal Mimari ve Yapay Zeka Mühendisliği",
      subheading: "Kıdemli Full-Stack Mühendisi ve Yapay Zeka Çözüm Mimarı",
      p1Prefix: "BT, yazılım geliştirme ve teknik eğitmenlik alanlarında 8 yılı aşan deneyimimle kurumsal sistemleri uçtan uca tasarlıyorum. Pilz Türkiye'de ",
      p1Mid1: " ve ",
      p1Mid2: " platformlarını, ",
      p1Mid3: " (merkezi FIDO2/QR kimlik ve YZ) ile ",
      p1Suffix: " (SAP ve Playwright RPA) motorlarıyla birlikte kurdum; 1.200+ REST API, 215+ EF Core/SQL tablosu, %80+ daha hızlı sipariş-fatura ve %80+ operasyonel verimlilik sağladım.",
      p2Prefix: "Çalışmalarım kontrollü OpenAI + Anthropic Claude RAG ve NL-to-SQL akışları (~%80 token tasarrufu, %75+ daha hızlı teknik yanıt), Sovos/ISIS GİB e-Fatura ve Azure bulut operasyonlarının yanı sıra yayında olan 3 açık kaynak geliştirici ürününü kapsar: ",
      coreHeading: "ANA MİMARİ YIĞIN",
      specHeading: "CANLI ÜRETİM UZMANLIKLARI",
    },
    experience: {
      kicker: "KARİYER YOLCULUĞU",
      heading: "İş Deneyimi",
      subtitle:
        "Endüstriyel proje liderliğinden uçtan uca kurumsal Full-Stack ve yapay zeka mimarisine",
      items: [
        {
          title: "Proje Geliştirme Mühendisi",
          subtitle: "Kıdemli Full-Stack ve Yapay Zeka Çözüm Mimarı",
          company: "Pilz Türkiye (Pilz GmbH & Co. KG)",
          location: "İstanbul, Türkiye",
          period: "Ağu 2024 – Günümüz",
          highlights: [
            "2 ana kurumsal platform (PilzPortal, EvenTracer), 2 ortak motor (InsightfulAI Kimlik/YZ ve WebRunner SAP RPA) ile n8n Doğal Dil SQL akışlarını sıfırdan mimarilendirip canlıya aldım",
            "1.200+ REST API ucu, 9 otonom arka plan servisi, 199 kurallı RBAC yetkilendirme, şifresiz FIDO2 Passkey ve uygulamasız telefon kamerası QR giriş sistemi geliştirdim",
            "OpenAI GPT + Anthropic Claude orkestrasyonuyla fabrika sahası için sesli talep oluşturma ve token maliyetini %80 düşüren 3 aşamalı yapay zeka veri zenginleştirme hunisi kurdum",
            "32-bit SAP GUI COM (SapHelper) ve Playwright CRM botlarıyla 23 SAP T-kodu, Sovos GİB e-Fatura entegrasyonu, TCMB otomatik kur kurtarma ve anlık SignalR altyapısı teslim ettim",
          ],
        },
        {
          title: "Full-Stack Yazılım Mühendisliği Eğitmeni (.NET & React)",
          subtitle: "Dönem Eğitmenliği ve Bitirme Projesi Mentorluğu",
          company: "Üçüncü Binyıl Akademi",
          location: "İstanbul, Türkiye",
          period: "Ağu 2023 – Ağu 2024",
          highlights: [
            "4 farklı dönemde 150+ öğrenci ve kurumsal katılımcıya 1.500+ saat canlı Full-Stack yazılım geliştirme eğitimi verdim",
            "C#, .NET Core, React, Next.js, SQL Server, Clean Architecture, REST API tasarımı ve yapay zeka destekli yazılım mühendisliği dersleri anlattım",
            "Uçtan uca bitirme projeleri, kod incelemeleri (code review) ve canlıya alma pratiklerinde mentorluk yaptım",
          ],
        },
        {
          title: "Bağımsız Full-Stack Yazılım Geliştirici ve Teknik Eğitmen",
          subtitle: "Web uygulamaları ve teknik mentorluk",
          company: "Bağımsız Yazılım Geliştirme ve Mentorluk",
          location: "Uzaktan",
          period: "Şub 2021 – Tem 2023",
          highlights: [
            "C#, ASP.NET Core, Entity Framework Core, React, TypeScript ve SQL Server ile web uygulamaları geliştirdim",
            "Yazılım geliştiricilere mentorluk yaptım ve uygulamalı .NET ve React atölyeleri düzenledim",
          ],
        },
        {
          title: "Proje Kontrol, BT ve ISO Sistemleri Sorumlusu (2018–2020) · Kıdemli Kontrol Mühendisi (2009–2018)",
          subtitle: null,
          company: "Behsaz Larzeh Melal Müşavir Mühendislik",
          location: "Urmiye, İran",
          period: "Şub 2009 – Eki 2020",
          highlights: [
            "Şirket içi BT teknik desteği, kurumsal web sitesi yönetimi, ISO kalite sistemi kurulumu, dokümantasyon ve proje kontrol süreçlerini yönettim (Mar 2018 – Eki 2020)",
            "Büyük ölçekli konut (496 daire) ve hastane projelerinde teknik ihale, sözleşme analizi ve çok disiplinli saha denetimine liderlik ettim (2009 – 2018)",
          ],
        },
      ],
    },
    projects: {
      kicker: "PORTFOLYO MİMARİSİ",
      heading: "Öne Çıkan Kurumsal Sistemler ve Açık Kaynak Ürünler",
      subtitle:
        "Canlı kurumsal operasyonları yöneten uçtan uca platformlar ile bağımsız olarak yayınlanan SEP-1865 MCP uygulamaları ve IDE eklentisi.",
      showcaseBtn: "Etkileşimli Mimari Sunumunu Aç",
      entHeading: "CANLI KURUMSAL SİSTEMLER (2 ANA PLATFORM + 2 ORTAK MOTOR)",
      entSub: "Pilz Türkiye · Canlı Üretim",
      ossHeading: "YAYINDA OLAN AÇIK KAYNAK ÜRÜNLER (2 SEP-1865 MCP + 1 IDE EKLENTİSİ)",
      ossSub: "GitHub · npm · PyPI · Resmi MCP Registry · Glama · VS Marketplace",
      visitSite: "Canlı Siteyi Ziyaret Et",
      liveSite: "Canlı Site",
      interactiveDemo: "Etkileşimli Demo",
      enterprise: [
        {
          id: "pilzportal",
          tier: "ANA PLATFORM #1",
          title: "PilzPortal — Kurumsal Operasyon Platformu",
          accessLabel: "Kurumsal Özel",
          description:
            "Teklif (CPQ) kuralları, sahada eller serbest iOS sesli yapay zeka, sinyalsiz çevrimdışı PWA senkronizasyonu, 5 API'li filo takibi (Arvento, OPET, HGS), Eğitim Akademisi, n8n Doğal Dil SQL sohbeti ve SAP/Sovos GİB e-Fatura süreçlerini birleştiren B2B CRM/ERP platformu.",
        },
        {
          id: "eventracer",
          tier: "ANA PLATFORM #2",
          title: "EvenTracer — Çok Kiracılı Fuar ve BI SaaS",
          accessLabel: "Kurumsal SaaS",
          description:
            "11 endüstriyel fuar, 2.525+ ziyaretçi ve 9.045 cari kaydını yöneten çok kiracılı fuar ve yönetici BI SaaS platformu: 3 sürükle-bırak tasarım stüdyosu, dinamik SkiaSharp QR yaka kartları, ElevenLabs VIP sesli QR kampanyaları (4,9x dönüşüm) ve 18 slaytlık OpenXML PPTX raporları.",
        },
        {
          id: "insightfulai",
          tier: "ORTAK SERVİS #1",
          title: "InsightfulAI — Merkezi Kimlik (IdP) ve YZ Katmanı",
          accessLabel: "Kurumsal Mikroservis",
          description:
            "Şifresiz dinamik FIDO2 Passkey, uygulamasız telefon kamerası QR girişi, 199 kurallı departman bazlı RBAC, EvenTracer için ortak OpenAI/Claude yönlendirmesi ve 18 doküman tipli 5 dilli CE/ISO teknik uyumluluk denetçisini sunan merkezi mikroservis.",
        },
        {
          id: "webrunner",
          tier: "YEREL MOTOR #2",
          title: "WebRunner — Yerel SAP ve CRM RPA Motoru",
          accessLabel: "Kurumsal Çekirdek Motor",
          description:
            ".NET 8 ile 32-bit SAP GUI COM (SapHelper) ve Playwright CRM botlarını birleştiren hibrit RPA motoru: 23 SAP T-kodu, canlı TCMB XML döviz kuru kurtarma, yüksek riskli GİB finans kilidi, derlemesiz 19 SQL seçici yaması ve iPhone Web Push geri bildirimi.",
        },
      ],
      openSource: [
        {
          id: "guardgit",
          badge: "SEP-1865 MCP Uygulaması · TypeScript",
          metric: "Glama Grade A (%92) · 5/5 Araç A",
          title: "GuardGit MCP v1.0.3",
          description:
            "Claude, Cursor ve Antigravity kod ajanları için yayında olan deterministik DevSecOps güvenlik kokpiti: gizli API anahtarlarını commit öncesi engeller, sıkıştırılmış JSON farklarını anahtar bazında çözer ve çalışma dizinine dokunmadan merge çakışmalarını tahmin eder.",
          primaryLabel: "GitHub",
          secondaryLabel: "npm",
        },
        {
          id: "filedashboard",
          badge: "SEP-1865 MCP Uygulaması · Python",
          metric: "PyPI · Glama Grade A (11/11 Araç A)",
          title: "FileDashboard MCP v1.0.0",
          description:
            "Hassas kişisel verileri (TCKN, IBAN, e-posta) buluta çıkmadan cihazda yerel olarak maskeleyen, salt-okunur DuckDB SQL, RapidFuzz çapraz dosya mutabakatı ve scikit-learn IsolationForest anomali tespiti sunan EN/TR analitik MCP uygulaması.",
          primaryLabel: "GitHub",
          secondaryLabel: "PyPI",
        },
        {
          id: "smartcommit",
          badge: "IDE Eklentisi · 0 Bağımlılık",
          metric: "9.426 Satır · 10 LLM",
          title: "Smart Commit Generator AI v1.7",
          description:
            "10 bulut ve çevrimdışı (Ollama) LLM sağlayıcısını destekleyen, 18 Git/PR otomasyon komutu, şifreli SecretStorage, katı Nonce CSP Webview ve deterministik commit öncesi kontroller sunan sıfır bağımlılıklı IDE eklentisi.",
          primaryLabel: "VS Marketplace",
          secondaryLabel: "Open VSX",
        },
      ],
    },
    skills: {
      kicker: "YETKİNLİKLER VE ÖLÇEK",
      heading: "Teknik Yetkinlikler ve Canlı Ölçütler",
      stats: [
        "Canlı Kurumsal Sistem",
        "Yayındaki Açık Kaynak Ürün",
        "Hizmet Verilen Kullanıcı",
        "Canlı API Uç Noktası",
      ],
      categories: ["Frontend & PWA", "Backend, Veri & AI", "Mimari, Güvenlik & RPA"],
    },
    contact: {
      kicker: "İLETİŞİM",
      heading: "İletişime Geçin",
      subtitle:
        "İstanbul'da Kıdemli / Full-Stack .NET, Çözüm Mimarisi ve Uygulamalı Yapay Zeka Mühendisliği rollerine veya AB, Birleşik Krallık, İrlanda, BAE ve ABD vize sponsorlu pozisyonlara açığım.",
      showcaseTitle: "Etkileşimli Mimari Sunumu",
      showcaseDesc: "Davet koduyla açın veya anlık onay talep edin",
      emailTitle: "E-Posta",
      whatsappTitle: "WhatsApp",
      whatsappDesc: "@hessam.mamagani · Hızlı yanıt",
      linkedinTitle: "LinkedIn",
      githubTitle: "GitHub",
      loc: "İstanbul, Türkiye",
      reloc: "İstanbul ve Vize Sponsorlu Relocation (AB / UK / IE / BAE / ABD) Seçeneklerine Açık",
    },
    footer: {
      role: "Kıdemli Full-Stack Yazılım Mühendisi · Yapay Zeka ve Çözüm Mimarı",
      rights: "Tüm hakları saklıdır.",
    },
  },
};
