import { useEffect, useState } from "react";

const copy = {
  en: {
    pageTitle: "BusinessOS — A clearer way to run your business",
    nav: ["Platform", "Workspaces", "Capabilities", "Principles"],
    eyebrow: "THE BUSINESS OPERATING PLATFORM",
    title: "A clearer way to",
    accent: "run your business.",
    intro: "Bring customer relationships, everyday operations and digital experiences into one connected system — with the clarity to make better decisions as you grow.",
    primary: "Explore the platform",
    secondary: "See the workspace",
    note: "One considered foundation. Room to grow.",
    preview: "PRODUCT PREVIEW",
    previewTitle: "Your business, in context.",
    previewSub: "An illustrative look at how connected work could feel.",
    overview: "Workspace overview",
    today: "Today",
    activity: "Recent activity",
    activityItems: [["Website brief received", "Customer workspace · 12 min ago"], ["Project review requested", "Delivery · 48 min ago"], ["New enquiry to review", "Inbox · 1 hr ago"]],
    tasks: "Your focus",
    taskItems: [["Review new enquiry", "Sales"], ["Prepare project outline", "Delivery"], ["Check approval notes", "Customer success"]],
    illustrative: "Illustrative interface · Not connected to live business data",
    platformLabel: "THE PLATFORM",
    platformTitle: "The moving parts, working together.",
    platformIntro: "A connected operating layer for the work that keeps a business moving — designed as one coherent experience, not a pile of disconnected tools.",
    modules: [
      ["01", "Customer experience", "Enquiries, orders, project updates, approvals, documents and support in a dedicated customer workspace."],
      ["02", "Business operations", "A more consistent way to coordinate leads, quotations, projects, tasks, teams and daily processes."],
      ["03", "Digital experience studio", "A structured journey for website planning, content, previews, feedback and delivery."],
      ["04", "Growth & insight", "Bring verified business activity into useful reporting, with clear context and traceable sources."],
      ["05", "Connect & communication", "Keep conversations and follow-ups connected to the customer, project or business activity they belong to."],
      ["06", "Governance & control", "Shape access around responsibilities, protect workspace boundaries and keep important actions accountable."]
    ],
    workEyebrow: "ONE PLATFORM · DISTINCT WORKSPACES",
    workTitle: "Different responsibilities. Clear boundaries.",
    workIntro: "The founder's services operation and each customer's own business workspace are separate environments — with different data, permissions and responsibilities.",
    founder: "Owner workspace",
    founderDesc: "Run the services business: review enquiries, coordinate delivery, manage team responsibilities and oversee business settings.",
    customer: "Customer workspace",
    customerDesc: "Give every customer a private place for their projects, requests, documents, approvals, orders and support.",
    staff: "Staff workspace",
    staffDesc: "Give team members access only to the work and tools their assigned responsibilities require.",
    boundary: "Tenant separation and role-based access are core requirements — not optional interface settings.",
    capabilitiesEyebrow: "DESIGNED TO EXTEND",
    capabilitiesTitle: "Start with the essentials. Expand with intention.",
    capabilitiesIntro: "BusinessOS is planned as a modular platform. Capabilities will become available only when the underlying workflows, permissions and verification are in place.",
    capabilityGroups: [
      ["Customer & sales", "CRM · Enquiries · Quotes · Orders · Customer portal"],
      ["Delivery & operations", "Projects · Tasks · Team workspace · Approvals · Support"],
      ["Digital & growth", "Website studio · Content · SEO · Campaigns · Analytics"],
      ["Business foundations", "Billing · Branches · Roles · Audit · Integrations"]
    ],
    principlesTitle: "Trust is part of the product.",
    principles: [
      ["Privacy by architecture", "Customer workspaces must remain isolated, with access enforced by verified permissions."],
      ["Honest product status", "No invented metrics, testimonials, integrations or claims that unfinished features are live."],
      ["Free-first foundations", "Prefer open standards and replaceable services. Paid infrastructure requires explicit approval."],
      ["Accessible by default", "Responsive layouts, keyboard access, readable contrast and reduced-motion support belong in the foundation."]
    ],
    footerTitle: "A more considered way to work.",
    footerNote: "BusinessOS is in active development. This website presents the product direction; preview panels are illustrative and are not connected to live business data.",
    language: "हिन्दी",
    languageLabel: "Change language",
    skip: "Skip to content",
    footerTag: "Built with clarity.",
    backTop: "Back to top",
    status: "IN DEVELOPMENT",
    previewLabel: "Preview",
    ownerTag: "01 / OWNER",
    customerTag: "02 / CUSTOMER",
    staffTag: "03 / STAFF"
  },
  hi: {
    pageTitle: "BusinessOS — बिज़नेस चलाने का स्पष्ट तरीका",
    nav: ["प्लेटफ़ॉर्म", "वर्कस्पेस", "क्षमताएँ", "सिद्धांत"],
    eyebrow: "बिज़नेस ऑपरेटिंग प्लेटफ़ॉर्म",
    title: "बिज़नेस चलाने का",
    accent: "एक अधिक स्पष्ट तरीका।",
    intro: "ग्राहक संबंधों, रोज़मर्रा के संचालन और डिजिटल अनुभवों को एक जुड़े हुए सिस्टम में लाएँ — ताकि बिज़नेस के साथ बेहतर फैसले लेना आसान हो।",
    primary: "प्लेटफ़ॉर्म देखें",
    secondary: "वर्कस्पेस देखें",
    note: "एक व्यवस्थित आधार। आगे बढ़ने की पूरी गुंजाइश।",
    preview: "प्रोडक्ट प्रीव्यू",
    previewTitle: "आपका बिज़नेस, एक नज़र में।",
    previewSub: "जुड़े हुए काम का एक उदाहरणात्मक इंटरफ़ेस।",
    overview: "वर्कस्पेस ओवरव्यू",
    today: "आज",
    activity: "हाल की गतिविधि",
    activityItems: [["वेबसाइट ब्रीफ़ मिला", "ग्राहक वर्कस्पेस · 12 मिनट पहले"], ["प्रोजेक्ट रिव्यू का अनुरोध", "डिलीवरी · 48 मिनट पहले"], ["नई पूछताछ की समीक्षा", "इनबॉक्स · 1 घंटे पहले"]],
    tasks: "आपका फोकस",
    taskItems: [["नई पूछताछ देखें", "सेल्स"], ["प्रोजेक्ट रूपरेखा बनाएँ", "डिलीवरी"], ["अप्रूवल नोट्स जाँचें", "कस्टमर सक्सेस"]],
    illustrative: "उदाहरणात्मक इंटरफ़ेस · लाइव बिज़नेस डेटा से जुड़ा नहीं",
    platformLabel: "प्लेटफ़ॉर्म",
    platformTitle: "बिज़नेस के हिस्से, एक साथ काम करते हुए।",
    platformIntro: "बिज़नेस को आगे बढ़ाने वाले कामों के लिए एक जुड़ी हुई व्यवस्था — अलग-अलग टूल्स का ढेर नहीं, बल्कि एक सुसंगत अनुभव।",
    modules: [
      ["01", "ग्राहक अनुभव", "पूछताछ, ऑर्डर, प्रोजेक्ट अपडेट, अप्रूवल, दस्तावेज़ और सपोर्ट के लिए अलग ग्राहक वर्कस्पेस।"],
      ["02", "बिज़नेस संचालन", "लीड, कोटेशन, प्रोजेक्ट, टास्क, टीम और रोज़मर्रा की प्रक्रियाओं का व्यवस्थित समन्वय।"],
      ["03", "डिजिटल एक्सपीरियंस स्टूडियो", "वेबसाइट प्लानिंग, कंटेंट, प्रीव्यू, फीडबैक और डिलीवरी की व्यवस्थित प्रक्रिया।"],
      ["04", "ग्रोथ और इनसाइट", "सत्यापित बिज़नेस गतिविधियों को उपयोगी रिपोर्ट में लाएँ, स्पष्ट स्रोतों के साथ।"],
      ["05", "कनेक्ट और कम्युनिकेशन", "बातचीत और फॉलो-अप को संबंधित ग्राहक, प्रोजेक्ट या काम से जोड़ें।"],
      ["06", "गवर्नेंस और कंट्रोल", "जिम्मेदारी के अनुसार एक्सेस तय करें, वर्कस्पेस सीमाएँ सुरक्षित रखें और ज़रूरी गतिविधियों का रिकॉर्ड रखें।"]
    ],
    workEyebrow: "एक प्लेटफ़ॉर्म · अलग-अलग वर्कस्पेस",
    workTitle: "अलग जिम्मेदारियाँ। स्पष्ट सीमाएँ।",
    workIntro: "संस्थापक का सर्विस ऑपरेशन और हर ग्राहक का अपना बिज़नेस वर्कस्पेस अलग वातावरण हैं — अपने डेटा, अनुमतियों और जिम्मेदारियों के साथ।",
    founder: "ओनर वर्कस्पेस",
    founderDesc: "सर्विस बिज़नेस चलाएँ: पूछताछ देखें, डिलीवरी समन्वित करें, टीम की जिम्मेदारियाँ और बिज़नेस सेटिंग संभालें।",
    customer: "ग्राहक वर्कस्पेस",
    customerDesc: "हर ग्राहक को उसके प्रोजेक्ट, अनुरोध, दस्तावेज़, अप्रूवल, ऑर्डर और सपोर्ट के लिए निजी स्थान दें।",
    staff: "स्टाफ वर्कस्पेस",
    staffDesc: "टीम सदस्यों को केवल उनके निर्धारित काम और जिम्मेदारियों के लिए ज़रूरी एक्सेस दें।",
    boundary: "टेनेंट सेपरेशन और रोल-बेस्ड एक्सेस मूल आवश्यकताएँ हैं — वैकल्पिक सेटिंग नहीं।",
    capabilitiesEyebrow: "आगे बढ़ने के लिए तैयार",
    capabilitiesTitle: "ज़रूरत से शुरुआत। सोच-समझकर विस्तार।",
    capabilitiesIntro: "BusinessOS एक मॉड्यूलर प्लेटफ़ॉर्म के रूप में नियोजित है। सुविधाएँ तभी उपलब्ध होंगी जब उनके वर्कफ़्लो, अनुमतियाँ और जाँच पूरी होंगी।",
    capabilityGroups: [
      ["ग्राहक और सेल्स", "CRM · पूछताछ · कोटेशन · ऑर्डर · ग्राहक पोर्टल"],
      ["डिलीवरी और संचालन", "प्रोजेक्ट · टास्क · टीम वर्कस्पेस · अप्रूवल · सपोर्ट"],
      ["डिजिटल और ग्रोथ", "वेबसाइट स्टूडियो · कंटेंट · SEO · कैंपेन · एनालिटिक्स"],
      ["बिज़नेस आधार", "बिलिंग · ब्रांच · रोल · ऑडिट · इंटीग्रेशन"]
    ],
    principlesTitle: "भरोसा भी प्रोडक्ट का हिस्सा है।",
    principles: [
      ["आर्किटेक्चर से प्राइवेसी", "ग्राहक वर्कस्पेस अलग रहें और एक्सेस सत्यापित अनुमतियों से नियंत्रित हो।"],
      ["प्रोडक्ट स्टेटस में ईमानदारी", "कोई नकली आँकड़े, प्रशंसापत्र, इंटीग्रेशन या अधूरी सुविधा के लाइव होने का दावा नहीं।"],
      ["Free-first आधार", "Open standards और बदले जा सकने वाले services को प्राथमिकता। Paid infrastructure के लिए स्पष्ट अनुमति ज़रूरी।"],
      ["पहुँच सभी के लिए", "Responsive layout, keyboard access, स्पष्ट contrast और reduced-motion सपोर्ट शुरुआत से ज़रूरी हैं।"]
    ],
    footerTitle: "काम करने का एक अधिक व्यवस्थित तरीका।",
    footerNote: "BusinessOS अभी विकास में है। यह वेबसाइट प्रोडक्ट की दिशा दिखाती है; प्रीव्यू पैनल उदाहरणात्मक हैं और लाइव बिज़नेस डेटा से जुड़े नहीं हैं।",
    language: "English",
    languageLabel: "भाषा बदलें",
    skip: "मुख्य सामग्री पर जाएँ",
    footerTag: "स्पष्टता के साथ निर्मित।",
    backTop: "ऊपर जाएँ",
    status: "विकास में",
    previewLabel: "प्रीव्यू",
    ownerTag: "01 / ओनर",
    customerTag: "02 / ग्राहक",
    staffTag: "03 / स्टाफ"
  },
} as const;

type Locale = keyof typeof copy;

function DashboardPreview({ t }: { t: (typeof copy)[Locale] }) {
  return <div className="preview-frame" aria-label={t.previewTitle}>
    <div className="preview-windowbar"><div className="window-dots"><i/><i/><i/></div><span>workspace.businessos</span><span className="preview-lock">◇ PRIVATE WORKSPACE</span></div>
    <div className="preview-content">
      <div className="preview-topline"><div><span className="preview-kicker">{t.preview}</span><h2>{t.overview}</h2></div><span className="preview-date">{t.today} <b>⌄</b></span></div>
      <div className="preview-welcome"><div><span className="preview-muted">BUSINESSOS / WORKSPACE</span><h3>{t.previewTitle}</h3><p>{t.previewSub}</p></div><div className="preview-avatar">B</div></div>
      <div className="preview-columns">
        <section className="preview-panel"><div className="panel-heading"><b>{t.activity}</b><span>•••</span></div>{t.activityItems.map((item,i)=><div className="activity-item" key={item[0]}><span className={"activity-icon activity-"+i}>{["↗","◇","＋"][i]}</span><div><b>{item[0]}</b><small>{item[1]}</small></div><span className="activity-arrow">↗</span></div>)}</section>
        <section className="preview-panel focus-panel"><div className="panel-heading"><b>{t.tasks}</b><span>•••</span></div>{t.taskItems.map((item,i)=><div className="task-item" key={item[0]}><span className="task-check"/><div><b>{item[0]}</b><small>{item[1]}</small></div></div>)}<div className="focus-foot"><span/> {t.status}</div></section>
      </div>
      <div className="preview-footnote"><span>◇</span>{t.illustrative}</div>
    </div>
  </div>;
}

export default function App() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.pageTitle;
  }, [locale]);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => { observer.disconnect(); document.documentElement.classList.remove("motion-ready"); };
  }, [locale]);

  return <div className="site-shell">
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="topbar">
      <a className="brand" href="#top" aria-label="BusinessOS home"><span className="brand-mark">B</span><span>Business<span className="brand-light">OS</span></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#platform">{t.nav[0]}</a><a href="#workspaces">{t.nav[1]}</a><a href="#capabilities">{t.nav[2]}</a><a href="#principles">{t.nav[3]}</a>
      </nav>
      <div className="top-actions"><button className="language-button" onClick={() => setLocale(locale === "en" ? "hi" : "en")} aria-label={t.languageLabel}><span className="language-dot"/> {t.language}</button><a className="header-cta" href="#platform">{t.primary}<span>↗</span></a></div>
    </header>

    <main id="main" tabIndex={-1}>
      <section className="hero section-wrap" id="top">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="eyebrow-line"/> {t.eyebrow}</div>
          <h1>{t.title}<br/><span>{t.accent}</span></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions"><a className="button-primary" href="#platform">{t.primary}<span>↗</span></a><a className="button-quiet" href="#preview">{t.secondary}<span>↓</span></a></div>
          <div className="hero-note"><span>✳</span>{t.note}</div>
        </div>
        <div className="hero-art reveal" id="preview"><div className="art-glow"/><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><div className="art-orbit orbit-c"/><div className="art-core"><span className="brand-mark">B</span><b>BusinessOS</b><small>ONE CONNECTED PLATFORM</small></div><div className="orbit-label label-a"><span>◫</span> Customers</div><div className="orbit-label label-b"><span>⌘</span> Operations</div><div className="orbit-label label-c"><span>✳</span> Digital</div><div className="orbit-label label-d"><span>↗</span> Growth</div><div className="art-caption"><i/> ONE PLATFORM · CLEAR BOUNDARIES</div></div>
      </section>

      <section className="preview-section section-wrap reveal">
        <div className="preview-intro"><div className="eyebrow">{t.preview}</div><h2>{t.previewTitle}</h2><p>{t.previewSub}</p></div>
        <DashboardPreview t={t}/>
      </section>

      <section className="platform-section section-wrap" id="platform">
        <div className="section-heading reveal"><div><div className="eyebrow">{t.platformLabel}</div><h2>{t.platformTitle}</h2></div><p>{t.platformIntro}</p></div>
        <div className="module-grid">{t.modules.map((item,i)=><article className="module-card reveal" key={item[0]}><div className="module-top"><span>{item[0]}</span><span className="module-symbol">{["◫","⌘","✳","↗","⌁","◇"][i]}</span></div><h3>{item[1]}</h3><p>{item[2]}</p><div className="module-line"/></article>)}</div>
      </section>

      <section className="workspace-section" id="workspaces"><div className="section-wrap workspace-inner">
        <div className="workspace-heading reveal"><div className="eyebrow eyebrow-light">{t.workEyebrow}</div><h2>{t.workTitle}</h2><p>{t.workIntro}</p></div>
        <div className="workspace-grid">
          {[{tag:t.ownerTag,title:t.founder,body:t.founderDesc,symbol:"⌂",kind:"owner"},{tag:t.customerTag,title:t.customer,body:t.customerDesc,symbol:"▦",kind:"customer"},{tag:t.staffTag,title:t.staff,body:t.staffDesc,symbol:"⌘",kind:"staff"}].map(item=><article className={"workspace-card "+item.kind+" reveal"} key={item.kind}><div className="workspace-card-top"><span className="workspace-symbol">{item.symbol}</span><span className="workspace-tag">{item.tag}</span></div><h3>{item.title}</h3><p>{item.body}</p><div className="workspace-decoration"><i/><i/><i/></div></article>)}
        </div><div className="boundary-note reveal"><span>◇</span>{t.boundary}</div>
      </div></section>

      <section className="capabilities-section section-wrap" id="capabilities"><div className="section-heading reveal"><div><div className="eyebrow">{t.capabilitiesEyebrow}</div><h2>{t.capabilitiesTitle}</h2></div><p>{t.capabilitiesIntro}</p></div>
        <div className="capability-grid">{t.capabilityGroups.map((item,i)=><article className="capability-card reveal" key={item[0]}><span className="capability-number">0{i+1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div>
      </section>

      <section className="principles-section section-wrap" id="principles"><div className="principles-heading reveal"><div className="eyebrow">BUSINESSOS FOUNDATION</div><h2>{t.principlesTitle}</h2></div><div className="principle-list">{t.principles.map((item,i)=><article className="principle-row reveal" key={item[0]}><span className="principle-number">0{i+1}</span><h3>{item[0]}</h3><p>{item[1]}</p><span className="principle-arrow">↗</span></article>)}</div></section>
    </main>

    <footer className="footer"><div className="footer-main section-wrap"><a className="brand footer-brand" href="#top"><span className="brand-mark">B</span><span>Business<span className="brand-light">OS</span></span></a><div><h2>{t.footerTitle}</h2><p>{t.footerNote}</p></div><a className="back-top" href="#top">{t.backTop} ↑</a></div><div className="footer-bottom section-wrap"><span>© 2026 BusinessOS</span><span>{t.footerTag}</span></div></footer>
    <nav className="mobile-nav" aria-label="Mobile navigation"><a href="#platform"><span>◫</span>{t.nav[0]}</a><a href="#workspaces"><span>▦</span>{t.nav[1]}</a><a href="#capabilities"><span>✳</span>{t.nav[2]}</a><a href="#principles"><span>◇</span>{t.nav[3]}</a></nav>
  </div>;
}
