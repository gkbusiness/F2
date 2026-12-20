import { useEffect, useState } from "react";

const content = {
  en: {
    nav: ["Platform", "Workspaces", "Principles"],
    eyebrow: "ONE CONNECTED BUSINESS WORKSPACE",
    title: "Run your business with",
    titleAccent: "more clarity.",
    intro: "Bring customer work, daily operations and digital growth into one considered workspace — designed to grow with the way your business works.",
    primary: "Explore the platform",
    secondary: "See what’s included",
    note: "A new foundation for the way business gets done.",
    label: "THE BUSINESSOS PLATFORM",
    sectionTitle: "Less scattered work. A clearer way forward.",
    sectionIntro: "BusinessOS brings the important parts of running a business into a connected experience. Start with what you need; expand when you are ready.",
    features: [
      { icon: "◫", title: "Customer experience", body: "Keep enquiries, orders, project updates, approvals and support connected to the right customer workspace." },
      { icon: "⌘", title: "Business operations", body: "Bring leads, quotations, projects, tasks and everyday workflows into a more consistent process." },
      { icon: "✳", title: "Digital experiences", body: "Plan and manage websites, content, previews and customer feedback with a clear delivery journey." },
      { icon: "↗", title: "Growth intelligence", body: "Understand activity and performance through reports built from real, traceable business data." },
    ],
    workTitle: "Two ways of working.",
    workIntro: "One platform, with clear boundaries between the founder’s service business and every customer’s own workspace.",
    founder: "Founder workspace",
    founderBody: "Operate the digital-services business: manage enquiries, delivery, team assignments and business settings.",
    customer: "Customer workspace",
    customerBody: "Give each business its own place for projects, documents, approvals, orders and support.",
    boundary: "Workspace data and permissions stay separate by design.",
    principlesTitle: "Built on principles that matter.",
    principles: [
      ["Clear by default", "A calm interface, purposeful navigation and no sidebar at any screen size."],
      ["Private by design", "Workspace boundaries and role permissions are core architecture, not optional settings."],
      ["Honest about progress", "No invented metrics, fake activity or claims that an unfinished integration is live."],
      ["Free-first foundations", "Prefer open standards and replaceable services. Paid services require explicit approval."],
    ],
    footerLine: "A clearer operating layer for modern business.",
    footerNote: "BusinessOS is in active development. Product capabilities will be marked available only after they are implemented and verified.",
    language: "हिन्दी",
    languageButton: "Change language",
    discover: "Discover",
    backTop: "Back to top",
    footerTagline: "Built with clarity.",
    pageTitle: "BusinessOS — Run your business with clarity",
    homeAria: "BusinessOS home",
    desktopNavAria: "Main navigation",
    mobileNavAria: "Mobile navigation",
    visualAria: "Abstract illustration of connected business workspaces",
    visualCenterLabel: "CONNECTED WORKSPACE",
    workspaceEyebrow: "ONE PLATFORM, DISTINCT SPACES",
    visualCustomers: "Customers",
    visualOperations: "Operations",
    visualDigital: "Digital",
    visualGrowth: "Growth",
    visualCaption: "ONE PLATFORM · CLEAR BOUNDARIES",
    ownerTag: "01 / OWNER",
    customerTag: "02 / CUSTOMER",
    skip: "Skip to content",
  },
  hi: {
    nav: ["प्लेटफ़ॉर्म", "वर्कस्पेस", "सिद्धांत"],
    eyebrow: "एक जुड़ा हुआ बिज़नेस वर्कस्पेस",
    title: "अपने बिज़नेस को चलाएँ",
    titleAccent: "और अधिक स्पष्टता से।",
    intro: "ग्राहकों का काम, रोज़मर्रा के संचालन और डिजिटल विकास को एक व्यवस्थित वर्कस्पेस में जोड़ें — जो आपके बिज़नेस के साथ आगे बढ़े।",
    primary: "प्लेटफ़ॉर्म देखें",
    secondary: "क्या शामिल है",
    note: "बिज़नेस चलाने के बेहतर तरीके की नई शुरुआत।",
    label: "BUSINESSOS प्लेटफ़ॉर्म",
    sectionTitle: "बिखरे हुए काम कम। आगे का रास्ता साफ़।",
    sectionIntro: "BusinessOS बिज़नेस चलाने के ज़रूरी हिस्सों को एक जुड़े हुए अनुभव में लाता है। ज़रूरत के अनुसार शुरुआत करें और तैयार होने पर आगे बढ़ें।",
    features: [
      { icon: "◫", title: "ग्राहक अनुभव", body: "पूछताछ, ऑर्डर, प्रोजेक्ट अपडेट, अप्रूवल और सपोर्ट को सही ग्राहक वर्कस्पेस से जोड़ें।" },
      { icon: "⌘", title: "बिज़नेस संचालन", body: "लीड, कोटेशन, प्रोजेक्ट, टास्क और रोज़मर्रा के काम को एक व्यवस्थित प्रक्रिया में लाएँ।" },
      { icon: "✳", title: "डिजिटल अनुभव", body: "वेबसाइट, कंटेंट, प्रीव्यू और ग्राहक फीडबैक को स्पष्ट डिलीवरी प्रक्रिया में संभालें।" },
      { icon: "↗", title: "ग्रोथ इंटेलिजेंस", body: "वास्तविक और जाँच योग्य बिज़नेस डेटा पर आधारित रिपोर्ट से गतिविधि और प्रदर्शन समझें।" },
    ],
    workTitle: "काम करने के दो तरीके।",
    workIntro: "एक प्लेटफ़ॉर्म, लेकिन संस्थापक के सर्विस बिज़नेस और हर ग्राहक के अपने वर्कस्पेस के बीच स्पष्ट सीमाएँ।",
    founder: "संस्थापक वर्कस्पेस",
    founderBody: "डिजिटल सर्विस बिज़नेस चलाएँ: पूछताछ, डिलीवरी, टीम असाइनमेंट और बिज़नेस सेटिंग संभालें।",
    customer: "ग्राहक वर्कस्पेस",
    customerBody: "हर बिज़नेस को प्रोजेक्ट, दस्तावेज़, अप्रूवल, ऑर्डर और सपोर्ट के लिए अपना स्थान दें।",
    boundary: "वर्कस्पेस का डेटा और permissions डिज़ाइन से अलग रखे जाते हैं।",
    principlesTitle: "ज़रूरी सिद्धांतों पर बना।",
    principles: [
      ["स्पष्टता पहले", "साफ़ इंटरफ़ेस, उद्देश्यपूर्ण नेविगेशन और किसी भी स्क्रीन पर sidebar नहीं।"],
      ["डिज़ाइन से सुरक्षा", "वर्कस्पेस की सीमाएँ और role permissions आर्किटेक्चर का मूल हिस्सा हैं।"],
      ["प्रगति में ईमानदारी", "कोई नकली आँकड़े, गतिविधि या अधूरे integration के live होने का दावा नहीं।"],
      ["Free-first आधार", "Open standards और बदले जा सकने वाले services को प्राथमिकता। Paid services के लिए स्पष्ट अनुमति ज़रूरी।"],
    ],
    footerLine: "आधुनिक बिज़नेस के लिए एक अधिक स्पष्ट संचालन व्यवस्था।",
    footerNote: "BusinessOS अभी विकास के चरण में है। कोई सुविधा तभी उपलब्ध बताई जाएगी जब वह वास्तव में बनकर जाँची जा चुकी हो।",
    language: "English",
    languageButton: "भाषा बदलें",
    discover: "जानें",
    backTop: "ऊपर जाएँ",
    footerTagline: "स्पष्टता के साथ निर्मित।",
    pageTitle: "BusinessOS — अपने बिज़नेस को स्पष्टता से चलाएँ",
    homeAria: "BusinessOS होम",
    desktopNavAria: "मुख्य नेविगेशन",
    mobileNavAria: "मोबाइल नेविगेशन",
    visualAria: "जुड़े हुए बिज़नेस वर्कस्पेस का अमूर्त चित्र",
    visualCenterLabel: "जुड़ा हुआ वर्कस्पेस",
    workspaceEyebrow: "एक प्लेटफ़ॉर्म, अलग-अलग वर्कस्पेस",
    visualCustomers: "ग्राहक",
    visualOperations: "संचालन",
    visualDigital: "डिजिटल",
    visualGrowth: "विकास",
    visualCaption: "एक प्लेटफ़ॉर्म · स्पष्ट सीमाएँ",
    ownerTag: "01 / संस्थापक",
    customerTag: "02 / ग्राहक",
    skip: "मुख्य सामग्री पर जाएँ",
  },
} as const;

type Locale = keyof typeof content;

export default function App() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = content[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.pageTitle;
  }, [locale]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="topbar">
        <a className="brand" href="#top" aria-label={t.homeAria}>
          <span className="brand-mark" aria-hidden="true">B</span>
          <span>Business<span className="brand-light">OS</span></span>
        </a>
        <nav className="desktop-nav" aria-label={t.desktopNavAria}>
          <a href="#platform">{t.nav[0]}</a>
          <a href="#workspaces">{t.nav[1]}</a>
          <a href="#principles">{t.nav[2]}</a>
        </nav>
        <div className="top-actions">
          <button className="language-button" onClick={() => setLocale(locale === "en" ? "hi" : "en")} aria-label={t.languageButton}>
            <span className="language-dot" aria-hidden="true" /> {t.language}
          </button>
          <a className="header-link" href="#platform">{t.discover} <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" aria-hidden="true" />{t.eyebrow}</div>
            <h1>{t.title}<br /><span>{t.titleAccent}</span></h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#platform">{t.primary}<span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#workspaces">{t.secondary}<span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-note"><span className="note-check" aria-hidden="true">✓</span>{t.note}</div>
          </div>
          <div className="hero-visual" aria-label={t.visualAria} role="img">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-center"><span className="visual-logo" aria-hidden="true">B</span><span>BusinessOS</span><small>{t.visualCenterLabel}</small></div>
            <div className="visual-node node-top"><span aria-hidden="true">◫</span><small>{t.visualCustomers}</small></div>
            <div className="visual-node node-right"><span aria-hidden="true">⌘</span><small>{t.visualOperations}</small></div>
            <div className="visual-node node-bottom"><span aria-hidden="true">✳</span><small>{t.visualDigital}</small></div>
            <div className="visual-node node-left"><span aria-hidden="true">↗</span><small>{t.visualGrowth}</small></div>
            <div className="visual-caption"><span className="live-dot" aria-hidden="true" /> {t.visualCaption}</div>
          </div>
        </section>

        <section className="platform-section section-wrap" id="platform">
          <div className="section-heading">
            <div><div className="eyebrow">{t.label}</div><h2>{t.sectionTitle}</h2></div>
            <p>{t.sectionIntro}</p>
          </div>
          <div className="feature-grid">
            {t.features.map((feature, index) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-top"><span className="feature-icon" aria-hidden="true">{feature.icon}</span><span className="feature-index">0{index + 1}</span></div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
                <span className="card-rule" />
              </article>
            ))}
          </div>
        </section>

        <section className="workspace-section" id="workspaces">
          <div className="section-wrap workspace-inner">
            <div className="workspace-heading">
              <div className="eyebrow eyebrow-light">{t.workspaceEyebrow}</div>
              <h2>{t.workTitle}</h2>
              <p>{t.workIntro}</p>
            </div>
            <div className="workspace-cards">
              <article className="workspace-card founder-card">
                <div className="workspace-card-top"><span className="workspace-symbol" aria-hidden="true">⌂</span><span className="workspace-tag">{t.ownerTag}</span></div>
                <h3>{t.founder}</h3><p>{t.founderBody}</p>
                <div className="workspace-lines"><i /><i /><i /></div>
              </article>
              <article className="workspace-card customer-card">
                <div className="workspace-card-top"><span className="workspace-symbol" aria-hidden="true">▦</span><span className="workspace-tag">{t.customerTag}</span></div>
                <h3>{t.customer}</h3><p>{t.customerBody}</p>
                <div className="workspace-lines"><i /><i /><i /></div>
              </article>
            </div>
            <div className="boundary-note"><span aria-hidden="true">◇</span>{t.boundary}</div>
          </div>
        </section>

        <section className="principles-section section-wrap" id="principles">
          <div className="principles-heading"><div className="eyebrow">{t.label}</div><h2>{t.principlesTitle}</h2></div>
          <div className="principle-list">
            {t.principles.map(([title, body], index) => (
              <article className="principle-row" key={title}>
                <span className="principle-number">0{index + 1}</span><h3>{title}</h3><p>{body}</p><span className="principle-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">B</span><span>Business<span className="brand-light">OS</span></span></a>
          <p>{t.footerLine}</p>
          <a className="back-top" href="#top">{t.backTop} ↑</a>
        </div>
        <div className="footer-bottom"><span>© 2026 BusinessOS</span><span>{t.footerNote}</span><span>{t.footerTagline}</span></div>
      </footer>

      <nav className="mobile-nav" aria-label={t.mobileNavAria}>
        <a href="#platform"><span aria-hidden="true">◫</span>{t.nav[0]}</a>
        <a href="#workspaces"><span aria-hidden="true">▦</span>{t.nav[1]}</a>
        <a href="#principles"><span aria-hidden="true">✳</span>{t.nav[2]}</a>
      </nav>
    </div>
  );
}
