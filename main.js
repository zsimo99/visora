const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const setCurrent = (el, on) => {
  if (!el) return;
  if (on) el.setAttribute('aria-current', 'true');
  else el.removeAttribute('aria-current');
};

const TRANSLATIONS = {
  en: {
    'meta.title': 'Visora | IT Solutions & Digital Presence Agency',
    'meta.desc': 'Visora designs and engineers high-converting websites, AI chatbots and automations, paid ad campaigns, Google review systems, video production, and social media under one senior team.',
    skip: 'Skip to content',
    'brand.aria': 'Visora, back to top',
    'nav.aria': 'Primary',
    'nav.services': 'Services',
    'nav.work': 'Solutions',
    'nav.studio': 'Studio',
    'nav.process': 'Process',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cta': 'Start a project',
    'nav.menuOpen': 'Open menu',
    'nav.menuClose': 'Close menu',
    'lang.aria': 'Language',
    'hero.pill': 'IT Solutions & Digital Presence Agency',
    'hero.line1': 'We Build & Grow',
    'hero.line2': 'Your Presence Online',
    'hero.lead': 'Websites, AI automations, paid acquisition, Google reviews, video production, and social media — engineered and managed by one accountable team.',
    'hero.cta': 'Start a project',
    'hero.secondary': 'Explore what we build',
    'screen.navCta': 'Get in touch',
    'screen.line1': 'A Stronger',
    'screen.line2': 'Digital Presence',
    'screen.sub': 'Websites, automation, and growth systems built to elevate your brand online.',
    'screen.cta': 'Start a Project',
    'screen.watch': 'Watch Our Work',
    'metrics.disciplines': 'Core disciplines',
    'metrics.networks': 'Ad networks managed',
    'metrics.automation': 'Automated lead response',
    'metrics.reply': 'Direct team reply',
    'metrics.replyVal': '< 24h',
    'platforms.aria': 'Managed advertising platforms',
    'platforms.label': 'Managed acquisition channels',
    'services.tag': 'Services',
    'services.title': 'Everything you need to compete online',
    'services.intro': 'Engage us for one discipline or consolidate all six. Every system is designed to work together, managed directly by the same senior specialists.',
    'svc.web.title': 'Websites & Web Apps',
    'svc.web.desc': 'Fast, conversion-focused websites, storefronts, and custom web applications engineered for mobile clarity, technical SEO, and measurable speed.',
    'svc.web.c1': 'Custom UI & Dev',
    'svc.web.c2': 'E-Commerce',
    'svc.web.c3': 'Core Web Vitals',
    'svc.web.cta': 'Plan a website',
    'svc.web.alt': 'Dual-screen developer workstation displaying web application code and a live analytics dashboard',
    'svc.web.badge': 'Engineering · Responsive',
    'svc.chat.bar': 'Visora Assistant · Automated',
    'svc.chat.m1': 'Are you open on Saturday?',
    'svc.chat.m2': 'Yes, 09:00 to 14:00. Shall I reserve a slot for you?',
    'svc.chat.m3': '10:30 please',
    'svc.chat.m4': 'Confirmed. Calendar invite and details are on the way.',
    'svc.chat.title': 'Automation & AI Chatbots',
    'svc.chat.desc': 'Customers receive accurate answers and instant bookings around the clock while lead routing and repetitive admin run automatically.',
    'svc.chat.c1': '24/7 Chat Agents',
    'svc.chat.c2': 'CRM Sync',
    'svc.chat.c3': 'Workflow Ops',
    'svc.chat.cta': 'Automate workflows',
    'svc.ads.h1': 'Channel Allocation',
    'svc.ads.h2': 'Live Optimization',
    'svc.ads.title': 'Performance Ads',
    'svc.ads.desc': 'Targeted campaigns across Google, Meta, TikTok, and LinkedIn with transparent attribution. Budget shifts toward whichever channel delivers qualified customers.',
    'svc.ads.c1': 'Search & Social',
    'svc.ads.c2': 'Conversion Tracking',
    'svc.ads.c3': 'Creative Testing',
    'svc.ads.cta': 'Launch a campaign',
    'svc.rev.title': 'Google Reviews & Reputation',
    'svc.rev.desc': 'Automated review invitations delivered at the right moment after service, paired with consistent, thoughtful responses that lift local search rankings.',
    'svc.rev.c1': 'Automated Invites',
    'svc.rev.c2': 'Managed Replies',
    'svc.rev.c3': 'Local SEO',
    'svc.rev.cta': 'Strengthen your reviews',
    'svc.rev.profile': 'Google Business Profile',
    'svc.rev.prompt': 'Thank you for working with us. How was your experience?',
    'svc.rev.reply': 'Verified reply published by your team',
    'svc.vid.title': 'Video Editing & Post',
    'svc.vid.desc': 'Short-form reels, performance ad creatives, and brand films. Send us raw footage and receive color-graded, captioned edits ready to publish.',
    'svc.vid.c1': 'Reels & Shorts',
    'svc.vid.c2': 'Ad Creatives',
    'svc.vid.c3': 'Color & Sound',
    'svc.vid.cta': 'Send us footage',
    'svc.vid.badge': '00:14:08 · 4K Grade',
    'svc.soc.alt': 'Smartphone on a dark slate surface showing a folder of social media apps',
    'svc.soc.badge': 'Editorial Calendar · Multi-Channel',
    'svc.soc.title': 'Social Media',
    'svc.soc.desc': 'A structured content calendar, restrained art direction tailored to your identity, and active day-to-day community management.',
    'svc.soc.c1': 'Content Calendar',
    'svc.soc.c2': 'Visual Direction',
    'svc.soc.c3': 'Community Care',
    'svc.soc.cta': 'Plan your content',
    'lab.tag': 'Capability Lab',
    'lab.title': 'Test what we engineer, right here',
    'lab.intro': 'Instead of static case studies, interact with three working slices of the websites, AI agents, and growth systems we build.',
    'lab.tablistAria': 'Interactive capability demos',
    'lab.tab.web': '01 · Website & Speed',
    'lab.tab.ai': '02 · Live AI Agent',
    'lab.tab.growth': '03 · Growth Stack Builder',
    'lab.web.modeAria': 'Website build mode',
    'lab.web.legacy': 'Typical Template',
    'lab.web.visora': 'Visora Build',
    'lab.web.deviceAria': 'Preview device',
    'lab.web.desktop': 'Desktop',
    'lab.web.mobile': 'Mobile',
    'lab.web.replay': 'Replay load',
    'lab.web.loadingLegacy': 'Loading 38 scripts & 4.2 MB theme media…',
    'lab.web.legacyBanner': '4.2 MB unoptimized banner · CLS +0.34 shift',
    'lab.web.popupTag': 'WAIT! 10% OFF',
    'lab.web.popupClose': 'Dismiss demo popup',
    'lab.web.legacyPopup': 'Subscribe before you browse — blocking content',
    'lab.web.cookieBar': 'Cookie banner + 6 third-party trackers still loading…',
    'lab.web.vPill': 'Book now',
    'lab.web.vKicker': 'Instant clarity · 0.00 layout shift',
    'lab.web.vTitle': 'High-trust value above the fold, built to convert on mobile',
    'lab.web.vCta': 'Start inquiry',
    'lab.web.vWidget': 'Instant booking',
    'lab.web.slotsAria': 'Demo booking slots',
    'lab.web.slotResp': '12ms response',
    'lab.web.badgeFast': '0.6s LCP',
    'lab.web.badgeSeo': 'Technical SEO',
    'lab.web.badgeA11y': 'WCAG AA',
    'lab.web.reqVisora': '9 requests · 310 KB',
    'lab.web.reqLegacy': '64 requests · 4.9 MB',
    'lab.web.reqLoading': 'Fetching 64 requests…',
    'lab.web.clsVisora': 'CLS 0.00 · Stable',
    'lab.web.clsLegacy': 'CLS 0.34 · Layout shift',
    'lab.web.auditHead': 'LIGHTHOUSE & CORE WEB VITALS',
    'lab.web.verdictPass': 'Passed · Core Web Vitals',
    'lab.web.verdictFail': 'Failed · High bounce risk',
    'lab.web.verdictRun': 'Measuring live load…',
    'lab.web.gPerf': 'Performance',
    'lab.web.gSeo': 'SEO',
    'lab.web.gA11y': 'Accessibility',
    'lab.web.gBp': 'Best Practices',
    'lab.web.cwvLcp': 'Largest Paint (LCP)',
    'lab.web.cwvCls': 'Layout Shift (CLS)',
    'lab.web.cwvInp': 'Input Delay (INP)',
    'lab.web.cwvWeight': 'Page Weight',
    'lab.web.vDiff1': 'Clean hand-crafted HTML/CSS with zero bloated page builders',
    'lab.web.vDiff2': 'Preloaded WebP media & locked aspect ratios prevent layout shift',
    'lab.web.vDiff3': 'Direct mobile-first CTA path maximizes conversion on paid traffic',
    'lab.web.lDiff1': 'Heavy theme plugins block rendering for seconds on mobile networks',
    'lab.web.lDiff2': 'Uncompressed banners & late popups shove content mid-tap (CLS 0.34)',
    'lab.web.lDiff3': 'Slow loads burn paid ad clicks before visitors ever see your offer',
    'lab.web.cta': 'Upgrade your website',
    'lab.ai.header': 'Visora AI Agent · Live Simulation',
    'lab.ai.reset': 'Reset',
    'lab.ai.pick': 'Click a customer message to test the agent:',
    'lab.ai.welcome': 'Hello! I am the Visora automated concierge. Click any customer question below to watch the live reply and backend workflow execute.',
    'lab.ai.p1': 'Can I book a consultation Saturday at 10:30?',
    'lab.ai.p2': 'We need a website, ads, and video editing together.',
    'lab.ai.p3': 'Can this bot reply in English, French, and Arabic?',
    'lab.ai.r1': 'Saturday at 10:30 is available. I have reserved your slot and sent the calendar invite—would you like to share your current website URL ahead of the call?',
    'lab.ai.r2': 'Yes—our senior team handles web engineering, multi-channel paid ads, and video post-production under one unified plan. Typical launch is 3 to 5 weeks with weekly working previews.',
    'lab.ai.r3': 'Yes! Our AI agents detect visitor language automatically and reply fluently in English, French, and Arabic (including RTL layouts) while syncing every lead cleanly to your CRM.',
    'lab.ai.traceHead': 'BACKEND AUTOMATION TRACE',
    'lab.ai.idle': 'Standing by',
    'lab.ai.running': 'Executing...',
    'lab.ai.complete': 'Workflow complete',
    'lab.ai.s1t': 'Intent & Language Detected',
    'lab.ai.s1d': 'Classifies inquiry type, urgency, and visitor language in under 200ms.',
    'lab.ai.s2t': 'CRM Lead Profile Synced',
    'lab.ai.s2d': 'Creates a structured deal record with tags and conversation context.',
    'lab.ai.s3t': 'Workflow Action Executed',
    'lab.ai.s3d': 'Checks live calendar slots or attaches the right service scope.',
    'lab.ai.s4t': 'Instant Team Alert Sent',
    'lab.ai.s4d': 'Delivers a clean summary to your email, Slack, or WhatsApp.',
    'lab.ai.d1_book': 'Intent: Booking · Saturday 10:30 · Language: EN',
    'lab.ai.d2_book': 'Lead #VS-482 created in CRM · Stage: Consultation',
    'lab.ai.d3_book': 'Calendar API: Saturday 10:30 locked & invite queued',
    'lab.ai.d4_book': 'Notification dispatched to team inbox & WhatsApp',
    'lab.ai.d1_bundle': 'Intent: Multi-Service Scope · Web + Ads + Video',
    'lab.ai.d2_bundle': 'Lead #VS-483 tagged: Integrated Growth Retainer',
    'lab.ai.d3_bundle': 'Attached 3–5 week roadmap template & discovery link',
    'lab.ai.d4_bundle': 'Assigned directly to senior engineering & ads leads',
    'lab.ai.d1_lang': 'Intent: Multilingual Capability · EN / FR / AR',
    'lab.ai.d2_lang': 'Lead #VS-484 enriched · Preference: Multilingual + RTL',
    'lab.ai.d3_lang': 'Loaded localized knowledge base & tone rules',
    'lab.ai.d4_lang': 'Summary logged with zero manual handoff required',
    'lab.ai.cta': 'Automate your leads',
    'lab.sim.pick': 'Toggle the levers you want in your system',
    'lab.sim.l1t': 'Conversion Website',
    'lab.sim.l1d': 'Fast landing pages & clean tracking',
    'lab.sim.l2t': 'Multi-Channel Paid Ads',
    'lab.sim.l2d': 'Google, Meta, TikTok & LinkedIn',
    'lab.sim.l3t': '24/7 AI Lead Assistant',
    'lab.sim.l3d': 'Instant answers, booking & CRM sync',
    'lab.sim.l4t': 'Short-Form Video & Social',
    'lab.sim.l4d': 'Edited reels, ad creatives & calendar',
    'lab.sim.l5t': 'Automated Google Reviews',
    'lab.sim.l5d': 'Post-service invites & local SEO',
    'lab.sim.outHead': 'SYSTEM COVERAGE DIAGNOSTIC',
    'lab.sim.activeSuffix': 'Active',
    'lab.sim.b1': 'Audience Reach & Traffic',
    'lab.sim.b2': 'Visitor-to-Lead Capture',
    'lab.sim.b3': 'Social Proof & Local Trust',
    'lab.sim.b4': 'Attribution & System Cohesion',
    'lab.sim.lvlStrong': 'Strong',
    'lab.sim.lvlSolid': 'Solid',
    'lab.sim.lvlFocused': 'Focused',
    'lab.sim.lvlIdle': 'Not included',
    'lab.sim.lvlInstant': 'Instant 24/7',
    'lab.sim.lvlStandard': 'Form-only',
    'lab.sim.lvlCompound': 'Compounding',
    'lab.sim.lvlEndToEnd': 'End-to-End',
    'lab.sim.lvlModular': 'Modular',
    'lab.sim.summaryFull': 'Full-funnel coverage: ads and reels bring traffic, your website and AI assistant convert visitors 24/7, and automated reviews compound trust.',
    'lab.sim.summaryGrowth': 'Balanced multi-channel system combining conversion infrastructure with active demand generation under one team.',
    'lab.sim.summaryFocus': 'Focused standalone engagement—ideal for fixing your highest-leverage bottleneck first before expanding.',
    'lab.sim.summaryEmpty': 'Toggle one or more capabilities on the left to preview how they combine into your system.',
    'lab.sim.cta': 'Request this custom stack',
    'tag.website': 'Website',
    'tag.webapp': 'Web App',
    'tag.automation': 'Automation',
    'tag.linkedinAds': 'LinkedIn Ads',
    'tag.social': 'Social Media',
    'tag.reviews': 'Google Reviews',
    'tag.video': 'Video Editing',
    'tag.tiktokAds': 'TikTok Ads',
    'studio.tag': 'The Studio',
    'studio.title': 'One integrated partner, zero fragmentation',
    'studio.lead': 'Growing businesses lose time and consistency juggling separate web freelancers, ad buyers, and video editors. Visora consolidates engineering, brand direction, and acquisition into one disciplined workflow.',
    'studio.p1.title': 'Direct access to senior specialists',
    'studio.p1.desc': 'You work directly with the engineers, designers, and strategists building your systems — without layers of handoffs.',
    'studio.p2.title': 'Cohesive brand and technical stack',
    'studio.p2.desc': 'Your website, ad creatives, CRM automations, and social channels share one consistent identity and tracking architecture.',
    'studio.p3.title': '100% ownership from day one',
    'studio.p3.desc': 'Every codebase, domain, analytics property, ad account, and project file stays registered cleanly under your business.',
    'studio.img1Alt': 'Minimalist concrete and glass studio meeting room with natural light across a long timber table',
    'studio.img2Alt': 'Architectural dark steel and glass studio workspace corridor',
    'studio.caption': 'Strategy, Engineering & Creative Direction',
    'process.tag': 'Process',
    'process.title': 'A clear, four-stage delivery model',
    'process.intro': 'Structured milestones, regular working previews, and transparent handoffs from initial audit through long-term growth.',
    'process.s1.title': 'Discover',
    'process.s1.desc': 'We audit your current presence, clarify commercial goals, and map the highest-leverage improvements.',
    'process.s1.out': 'Audit & Roadmap',
    'process.s2.title': 'Build',
    'process.s2.desc': 'We design, engineer, and connect your site, automations, and tracking — sharing live progress every step.',
    'process.s2.out': 'Design & Engineering',
    'process.s3.title': 'Grow',
    'process.s3.desc': 'We launch campaigns, activate review and social systems, and refine conversion paths using real data.',
    'process.s3.out': 'Launch & Acquisition',
    'process.s4.title': 'Support',
    'process.s4.desc': 'We stay onboard to maintain performance, ship new pages or automations, and keep channels advancing.',
    'process.s4.out': 'Ongoing Retainer',
    'faq.tag': 'Common Questions',
    'faq.title': 'Practical answers before we begin',
    'faq.introPrefix': 'Have a specific technical or scope question? Write directly to',
    'faq.q1': 'Can we start with a single service instead of a full retainer?',
    'faq.a1': 'Yes. Many clients begin with a focused website rebuild, an automation workflow, or a single ad channel before expanding into additional services once the foundation is performing.',
    'faq.q2': 'How long does a typical website or automation project take?',
    'faq.a2': 'Focused marketing sites and chatbots usually launch within 2 to 4 weeks. Larger custom web applications or multi-channel launch systems typically span 5 to 8 weeks with weekly working previews.',
    'faq.q3': 'Do we own our website, source code, and advertising accounts?',
    'faq.a3': 'Completely. Your domain, hosting, repository, analytics, and ad accounts are set up under your company credentials so you retain full ownership and historical data at all times.',
    'faq.q4': 'How do video editing and social media workflows operate?',
    'faq.a4': 'You drop raw clips or assets into a shared workspace folder. We handle editing, pacing, color grading, captions, scheduling, and comment responses on an agreed monthly calendar.',
    'faq.q5': 'What happens after launch if we need updates or support?',
    'faq.a5': 'We offer structured monthly support retainers covering uptime monitoring, performance maintenance, new landing pages, ad optimization, and ongoing automation adjustments — with under 24-hour response times.',
    'contact.tag': 'Contact',
    'contact.title': 'Let’s build your digital presence',
    'contact.introPrefix': 'Tell us what you need in a few lines, or write directly to',
    'contact.introSuffix': 'We respond within one business day.',
    'contact.imgAlt': 'Sunlit minimalist glass studio workspace with a laptop overlooking the city',
    'form.name': 'Name',
    'form.namePh': 'Alex Morgan',
    'form.email': 'Work email',
    'form.emailPh': 'alex@company.com',
    'form.services': 'Which services are you interested in?',
    'pill.web': 'Website',
    'pill.auto': 'Automation & chatbot',
    'pill.ads': 'Performance ads',
    'pill.reviews': 'Google reviews',
    'pill.video': 'Video editing',
    'pill.social': 'Social media',
    'form.message': 'Project overview',
    'form.messagePh': 'Share your goals, timeline, or current website URL...',
    'form.submit': 'Draft project email',
    'form.status': 'Opens your email client with the details pre-filled.',
    'form.prefilled': 'Selected services pre-filled above — add a few lines about your project.',
    'form.sent': 'Your email app should now be open, ready to send. If nothing opened, write to hello@visora.agency.',
    'form.subjectPrefix': 'Project inquiry from',
    'form.servicesPrefix': 'Services',
    'footer.desc': 'IT solutions, digital products, and performance growth engineered under one senior team.',
    'footer.navAria': 'Site sections',
    'footer.navHead': 'Navigation',
    'footer.work': 'Solutions',
    'footer.studio': 'The Studio',
    'footer.contactHead': 'Direct Contact',
    'footer.reply': 'Response within 1 business day',
    'footer.legal': '© 2026 Visora. All rights reserved.',
    'footer.top': 'Back to top',
  },

  fr: {
    'meta.title': 'Visora | Agence de solutions IT & présence digitale',
    'meta.desc': 'Visora conçoit des sites web performants, chatbots et automatisations IA, campagnes publicitaires, avis Google, montage vidéo et réseaux sociaux avec une seule équipe senior.',
    skip: 'Aller au contenu',
    'brand.aria': 'Visora, retour en haut',
    'nav.aria': 'Navigation principale',
    'nav.services': 'Services',
    'nav.work': 'Solutions',
    'nav.studio': 'Studio',
    'nav.process': 'Méthode',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cta': 'Démarrer un projet',
    'nav.menuOpen': 'Ouvrir le menu',
    'nav.menuClose': 'Fermer le menu',
    'lang.aria': 'Langue',
    'hero.pill': 'Agence de solutions IT & présence digitale',
    'hero.line1': 'Nous bâtissons et développons',
    'hero.line2': 'Votre présence en ligne',
    'hero.lead': 'Sites web, automatisations IA, acquisition payante, avis Google, production vidéo et réseaux sociaux — conçus et pilotés par une seule équipe dédiée.',
    'hero.cta': 'Démarrer un projet',
    'hero.secondary': 'Voir ce que nous bâtissons',
    'screen.navCta': 'Contact',
    'screen.line1': 'Une Présence',
    'screen.line2': 'Digitale Plus Forte',
    'screen.sub': 'Sites web, automatisations et croissance conçus pour faire rayonner votre marque.',
    'screen.cta': 'Démarrer un projet',
    'screen.watch': 'Voir nos projets',
    'metrics.disciplines': 'Expertises intégrées',
    'metrics.networks': 'Réseaux publicitaires gérés',
    'metrics.automation': 'Réponse client automatisée',
    'metrics.reply': 'Réponse directe de l’équipe',
    'metrics.replyVal': '< 24h',
    'platforms.aria': 'Plateformes publicitaires gérées',
    'platforms.label': 'Canaux d’acquisition pilotés',
    'services.tag': 'Services',
    'services.title': 'Tout ce qu’il faut pour performer en ligne',
    'services.intro': 'Faites appel à nous pour un besoin ciblé ou réunissez nos six expertises. Chaque levier est pensé pour fonctionner ensemble avec les mêmes spécialistes seniors.',
    'svc.web.title': 'Sites web & applications',
    'svc.web.desc': 'Sites vitrines, boutiques e-commerce et applications sur mesure conçus pour la rapidité, la clarté mobile, le SEO technique et la conversion.',
    'svc.web.c1': 'UI & Dev sur mesure',
    'svc.web.c2': 'E-Commerce',
    'svc.web.c3': 'Core Web Vitals',
    'svc.web.cta': 'Planifier un site web',
    'svc.web.alt': 'Poste de développement double écran affichant du code web et un tableau de bord analytique',
    'svc.web.badge': 'Ingénierie · Responsive',
    'svc.chat.bar': 'Assistant Visora · Automatisé',
    'svc.chat.m1': 'Êtes-vous ouvert le samedi ?',
    'svc.chat.m2': 'Oui, de 9h00 à 14h00. Souhaitez-vous réserver un créneau ?',
    'svc.chat.m3': '10h30 s’il vous plaît',
    'svc.chat.m4': 'Confirmé. L’invitation et les détails viennent d’être envoyés.',
    'svc.chat.title': 'Automatisation & chatbots IA',
    'svc.chat.desc': 'Vos clients obtiennent des réponses fiables et réservent 24h/24 pendant que le routage CRM et les tâches répétitives tournent automatiquement.',
    'svc.chat.c1': 'Agents 24/7',
    'svc.chat.c2': 'Synchro CRM',
    'svc.chat.c3': 'Workflows',
    'svc.chat.cta': 'Automatiser vos flux',
    'svc.ads.h1': 'Répartition budgétaire',
    'svc.ads.h2': 'Optimisation continue',
    'svc.ads.title': 'Publicité à la performance',
    'svc.ads.desc': 'Campagnes ciblées sur Google, Meta, TikTok et LinkedIn avec un suivi clair des conversions. Le budget s’oriente vers les canaux les plus rentables.',
    'svc.ads.c1': 'Search & Social',
    'svc.ads.c2': 'Suivi conversions',
    'svc.ads.c3': 'Tests créatifs',
    'svc.ads.cta': 'Lancer une campagne',
    'svc.rev.title': 'Avis Google & réputation',
    'svc.rev.desc': 'Invitations automatisées envoyées au bon moment après chaque prestation, complétées par des réponses soignées qui renforcent votre SEO local.',
    'svc.rev.c1': 'Collecte automatisée',
    'svc.rev.c2': 'Réponses gérées',
    'svc.rev.c3': 'SEO local',
    'svc.rev.cta': 'Renforcer vos avis',
    'svc.rev.profile': 'Fiche Google Business',
    'svc.rev.prompt': 'Merci pour votre confiance. Comment s’est passée votre expérience ?',
    'svc.rev.reply': 'Réponse vérifiée publiée par votre équipe',
    'svc.vid.title': 'Montage & post-production',
    'svc.vid.desc': 'Reels, créations publicitaires et films d’entreprise. Envoyez vos rushs bruts et recevez des vidéos étalonnées et sous-titrées prêtes à publier.',
    'svc.vid.c1': 'Reels & Shorts',
    'svc.vid.c2': 'Créas Ads',
    'svc.vid.c3': 'Étalonnage & Son',
    'svc.vid.cta': 'Envoyer vos rushs',
    'svc.vid.badge': '00:14:08 · Étalonnage 4K',
    'svc.soc.alt': 'Smartphone sur fond ardoise affichant un dossier d’applications de réseaux sociaux',
    'svc.soc.badge': 'Calendrier éditorial · Multi-canal',
    'svc.soc.title': 'Réseaux sociaux',
    'svc.soc.desc': 'Un calendrier éditorial structuré, une direction artistique fidèle à votre image et une gestion quotidienne de votre communauté.',
    'svc.soc.c1': 'Calendrier éditorial',
    'svc.soc.c2': 'Direction visuelle',
    'svc.soc.c3': 'Gestion communauté',
    'svc.soc.cta': 'Planifier vos contenus',
    'lab.tag': 'Labo Interactif',
    'lab.title': 'Testez notre ingénierie, directement ici',
    'lab.intro': 'Au lieu de captures statiques, manipulez trois démonstrateurs vivants des sites web, agents IA et moteurs d’acquisition que nous concevons.',
    'lab.tablistAria': 'Démonstrateurs interactifs',
    'lab.tab.web': '01 · Site & Performance',
    'lab.tab.ai': '02 · Agent IA en Direct',
    'lab.tab.growth': '03 · Simulateur de Stack',
    'lab.web.modeAria': 'Mode d’affichage du site',
    'lab.web.legacy': 'Template Classique',
    'lab.web.visora': 'Standard Visora',
    'lab.web.deviceAria': 'Aperçu appareil',
    'lab.web.desktop': 'Bureau',
    'lab.web.mobile': 'Mobile',
    'lab.web.replay': 'Rejouer le test',
    'lab.web.loadingLegacy': 'Chargement de 38 scripts et 4,2 Mo de médias…',
    'lab.web.legacyBanner': 'Bannière 4,2 Mo non optimisée · décalage CLS +0,34',
    'lab.web.popupTag': 'ATTENDEZ ! -10 %',
    'lab.web.popupClose': 'Fermer la popup de démonstration',
    'lab.web.legacyPopup': 'Inscrivez-vous avant de visiter — bloque l’action',
    'lab.web.cookieBar': 'Bandeau cookies + 6 traceurs tiers en cours de chargement…',
    'lab.web.vPill': 'Réserver',
    'lab.web.vKicker': 'Clarté immédiate · 0,00 décalage',
    'lab.web.vTitle': 'Proposition de valeur nette dès l’ouverture, pensée pour mobile',
    'lab.web.vCta': 'Démarrer',
    'lab.web.vWidget': 'Réservation directe',
    'lab.web.slotsAria': 'Créneaux de démonstration',
    'lab.web.slotResp': 'réponse 12 ms',
    'lab.web.badgeFast': '0,6s LCP',
    'lab.web.badgeSeo': 'SEO technique',
    'lab.web.badgeA11y': 'WCAG AA',
    'lab.web.reqVisora': '9 requêtes · 310 Ko',
    'lab.web.reqLegacy': '64 requêtes · 4,9 Mo',
    'lab.web.reqLoading': 'Téléchargement de 64 requêtes…',
    'lab.web.clsVisora': 'CLS 0,00 · Stable',
    'lab.web.clsLegacy': 'CLS 0,34 · Décalage visuel',
    'lab.web.auditHead': 'LIGHTHOUSE & CORE WEB VITALS',
    'lab.web.verdictPass': 'Validé · Core Web Vitals',
    'lab.web.verdictFail': 'Échec · Fort taux de rebond',
    'lab.web.verdictRun': 'Mesure en direct…',
    'lab.web.gPerf': 'Performance',
    'lab.web.gSeo': 'SEO',
    'lab.web.gA11y': 'Accessibilité',
    'lab.web.gBp': 'Bonnes pratiques',
    'lab.web.cwvLcp': 'Affichage principal (LCP)',
    'lab.web.cwvCls': 'Stabilité visuelle (CLS)',
    'lab.web.cwvInp': 'Réactivité (INP)',
    'lab.web.cwvWeight': 'Poids total',
    'lab.web.vDiff1': 'Code HTML/CSS sur mesure sans constructeurs de pages lourds',
    'lab.web.vDiff2': 'Médias WebP préchargés et ratios verrouillés sans saut visuel',
    'lab.web.vDiff3': 'Parcours mobile direct qui rentabilise chaque clic publicitaire',
    'lab.web.lDiff1': 'Plugins de thème lourds qui bloquent l’affichage sur réseau mobile',
    'lab.web.lDiff2': 'Bannières lourdes et popups tardives décalent la page (CLS 0,34)',
    'lab.web.lDiff3': 'La lenteur fait fuir vos prospects avant même qu’ils voient l’offre',
    'lab.web.cta': 'Moderniser votre site',
    'lab.ai.header': 'Agent IA Visora · Simulation Live',
    'lab.ai.reset': 'Réinitialiser',
    'lab.ai.pick': 'Cliquez sur une question client pour tester l’agent :',
    'lab.ai.welcome': 'Bonjour ! Je suis le concierge automatisé Visora. Cliquez sur une question ci-dessous pour observer la réponse et le workflow backend en direct.',
    'lab.ai.p1': 'Puis-je réserver un appel samedi à 10h30 ?',
    'lab.ai.p2': 'Nous voulons combiner site web, Ads et montage vidéo.',
    'lab.ai.p3': 'Cet agent peut-il répondre en français, anglais et arabe ?',
    'lab.ai.r1': 'Samedi à 10h30 est disponible. J’ai bloqué le créneau et envoyé l’invitation calendrier — souhaitez-vous partager l’URL de votre site actuel avant l’échange ?',
    'lab.ai.r2': 'Oui, notre équipe senior réunit développement web, campagnes publicitaires et post-production vidéo dans un seul plan. Comptez 3 à 5 semaines avec des aperçus hebdomadaires.',
    'lab.ai.r3': 'Tout à fait ! Nos agents détectent la langue automatiquement et répondent avec fluidité en français, anglais et arabe (RTL inclus) tout en synchronisant chaque prospect dans votre CRM.',
    'lab.ai.traceHead': 'EXÉCUTION BACKEND EN DIRECT',
    'lab.ai.idle': 'En attente',
    'lab.ai.running': 'Exécution...',
    'lab.ai.complete': 'Workflow exécuté',
    'lab.ai.s1t': 'Intention & langue détectées',
    'lab.ai.s1d': 'Identifie le besoin, l’urgence et la langue en moins de 200 ms.',
    'lab.ai.s2t': 'Fiche prospect synchronisée au CRM',
    'lab.ai.s2d': 'Crée une opportunité structurée avec tags et contexte.',
    'lab.ai.s3t': 'Action métier exécutée',
    'lab.ai.s3d': 'Vérifie l’agenda en temps réel ou prépare le bon périmètre.',
    'lab.ai.s4t': 'Notification équipe envoyée',
    'lab.ai.s4d': 'Transmet un résumé clair par email, Slack ou WhatsApp.',
    'lab.ai.d1_book': 'Intention : Réservation · Samedi 10h30 · Langue : FR',
    'lab.ai.d2_book': 'Lead #VS-482 créé dans le CRM · Étape : Rendez-vous',
    'lab.ai.d3_book': 'API Agenda : créneau 10h30 bloqué & invitation envoyée',
    'lab.ai.d4_book': 'Alerte transmise par email et WhatsApp à l’équipe',
    'lab.ai.d1_bundle': 'Intention : Dispositif global · Web + Ads + Vidéo',
    'lab.ai.d2_bundle': 'Lead #VS-483 tagué : Accompagnement Croissance',
    'lab.ai.d3_bundle': 'Feuille de route 3–5 semaines & lien agenda attachés',
    'lab.ai.d4_bundle': 'Assigné directement aux responsables tech & Ads',
    'lab.ai.d1_lang': 'Intention : Support multilingue · FR / EN / AR',
    'lab.ai.d2_lang': 'Lead #VS-484 enrichi · Préférence : Multilingue + RTL',
    'lab.ai.d3_lang': 'Base de connaissances localisée & ton de marque chargés',
    'lab.ai.d4_lang': 'Résumé archivé sans aucune ressaisie manuelle',
    'lab.ai.cta': 'Automatiser vos leads',
    'lab.sim.pick': 'Activez les leviers à intégrer dans votre système',
    'lab.sim.l1t': 'Site orienté conversion',
    'lab.sim.l1d': 'Pages rapides & mesure fiable',
    'lab.sim.l2t': 'Publicité multi-canaux',
    'lab.sim.l2d': 'Google, Meta, TikTok & LinkedIn',
    'lab.sim.l3t': 'Assistant IA 24/7',
    'lab.sim.l3d': 'Réponses, réservations & synchro CRM',
    'lab.sim.l4t': 'Vidéo courte & Réseaux sociaux',
    'lab.sim.l4d': 'Reels montés, créas Ads & calendrier',
    'lab.sim.l5t': 'Avis Google automatisés',
    'lab.sim.l5d': 'Invitations post-prestation & SEO local',
    'lab.sim.outHead': 'DIAGNOSTIC DE COUVERTURE',
    'lab.sim.activeSuffix': 'actifs',
    'lab.sim.b1': 'Portée & trafic qualifié',
    'lab.sim.b2': 'Capture des leads',
    'lab.sim.b3': 'Preuve sociale & confiance locale',
    'lab.sim.b4': 'Attribution & cohérence globale',
    'lab.sim.lvlStrong': 'Élevée',
    'lab.sim.lvlSolid': 'Solide',
    'lab.sim.lvlFocused': 'Ciblée',
    'lab.sim.lvlIdle': 'Non inclus',
    'lab.sim.lvlInstant': 'Instantanée 24/7',
    'lab.sim.lvlStandard': 'Formulaire seul',
    'lab.sim.lvlCompound': 'Cumulatif',
    'lab.sim.lvlEndToEnd': 'De bout en bout',
    'lab.sim.lvlModular': 'Modulaire',
    'lab.sim.summaryFull': 'Couverture complète : publicités et reels génèrent le trafic, votre site et l’agent IA convertissent 24h/24 et les avis Google consolident la confiance.',
    'lab.sim.summaryGrowth': 'Dispositif équilibré associant socle de conversion et acquisition active pilotés par la même équipe.',
    'lab.sim.summaryFocus': 'Intervention ciblée — idéale pour débloquer votre priorité numéro un avant d’élargir le périmètre.',
    'lab.sim.summaryEmpty': 'Activez un ou plusieurs leviers à gauche pour visualiser votre architecture sur mesure.',
    'lab.sim.cta': 'Demander ce dispositif',
    'tag.website': 'Site web',
    'tag.webapp': 'App web',
    'tag.automation': 'Automatisation',
    'tag.linkedinAds': 'LinkedIn Ads',
    'tag.social': 'Réseaux sociaux',
    'tag.reviews': 'Avis Google',
    'tag.video': 'Montage vidéo',
    'tag.tiktokAds': 'TikTok Ads',
    'studio.tag': 'Le Studio',
    'studio.title': 'Un partenaire intégré, zéro dispersion',
    'studio.lead': 'Les entreprises en croissance perdent du temps à coordonner séparément développeurs, acheteurs médias et monteurs. Visora réunit ingénierie, direction de marque et acquisition au sein d’un même processus.',
    'studio.p1.title': 'Accès direct aux spécialistes seniors',
    'studio.p1.desc': 'Vous échangez directement avec les ingénieurs, designers et stratèges qui construisent vos systèmes, sans intermédiaires.',
    'studio.p2.title': 'Identité et stack technique unifiés',
    'studio.p2.desc': 'Votre site web, vos créations publicitaires, vos automatisations CRM et vos réseaux partagent une identité et une mesure cohérentes.',
    'studio.p3.title': '100 % propriétaires dès le premier jour',
    'studio.p3.desc': 'Votre code source, nom de domaine, analytics, comptes publicitaires et fichiers restent enregistrés au nom de votre entreprise.',
    'studio.img1Alt': 'Salle de réunion architecturale en béton et verre baignée de lumière naturelle autour d’une table en bois',
    'studio.img2Alt': 'Couloir de studio moderne aux cloisons en verre et acier noir',
    'studio.caption': 'Stratégie, Ingénierie & Direction Créative',
    'process.tag': 'Méthode',
    'process.title': 'Une méthode claire en quatre étapes',
    'process.intro': 'Jalons structurés, aperçus fonctionnels réguliers et livrables transparents de l’audit initial à la croissance continue.',
    'process.s1.title': 'Découvrir',
    'process.s1.desc': 'Nous auditons votre présence actuelle, clarifions vos objectifs commerciaux et priorisons les leviers à plus fort impact.',
    'process.s1.out': 'Audit & Feuille de route',
    'process.s2.title': 'Construire',
    'process.s2.desc': 'Nous concevons, développons et connectons votre site, vos automatisations et votre tracking avec un suivi continu.',
    'process.s2.out': 'Design & Ingénierie',
    'process.s3.title': 'Développer',
    'process.s3.desc': 'Nous lançons vos campagnes, activons les avis et les réseaux sociaux, puis optimisons vos conversions à partir des données réelles.',
    'process.s3.out': 'Lancement & Acquisition',
    'process.s4.title': 'Accompagner',
    'process.s4.desc': 'Nous restons à vos côtés pour maintenir les performances, livrer de nouvelles pages ou automatisations et faire progresser vos canaux.',
    'process.s4.out': 'Suivi mensuel',
    'faq.tag': 'Questions fréquentes',
    'faq.title': 'Des réponses concrètes avant de démarrer',
    'faq.introPrefix': 'Une question technique ou de périmètre ? Écrivez directement à',
    'faq.q1': 'Pouvons-nous commencer par un seul service plutôt qu’un accompagnement complet ?',
    'faq.a1': 'Oui. De nombreux clients démarrent par une refonte de site, une automatisation précise ou un canal publicitaire avant d’étendre la collaboration une fois les bases performantes.',
    'faq.q2': 'Quel est le délai moyen pour un site web ou une automatisation ?',
    'faq.a2': 'Un site marketing ciblé ou un chatbot est généralement livré en 2 à 4 semaines. Les applications sur mesure ou dispositifs multicanaux s’étendent sur 5 à 8 semaines avec des points hebdomadaires.',
    'faq.q3': 'Sommes-nous propriétaires du site, du code source et des comptes publicitaires ?',
    'faq.a3': 'Entièrement. Votre domaine, hébergement, dépôt de code, analytics et comptes publicitaires sont créés sous vos identifiants afin que vous conserviez propriété et historique à tout moment.',
    'faq.q4': 'Comment fonctionnent le montage vidéo et la gestion des réseaux sociaux ?',
    'faq.a4': 'Vous déposez vos rushs bruts dans un espace partagé. Nous prenons en charge le montage, le rythme, l’étalonnage, les sous-titres, la planification et les réponses aux commentaires.',
    'faq.q5': 'Que comprend l’accompagnement après la mise en ligne ?',
    'faq.a5': 'Nos forfaits mensuels couvrent la surveillance, la maintenance technique, l’ajout de pages, l’optimisation des campagnes et les évolutions d’automatisations — avec une réponse sous 24 heures.',
    'contact.tag': 'Contact',
    'contact.title': 'Construisons votre présence digitale',
    'contact.introPrefix': 'Décrivez votre besoin en quelques lignes, ou écrivez directement à',
    'contact.introSuffix': 'Réponse garantie sous un jour ouvré.',
    'contact.imgAlt': 'Espace de travail lumineux en verre avec ordinateur portable face à la ville',
    'form.name': 'Nom',
    'form.namePh': 'Camille Laurent',
    'form.email': 'Email professionnel',
    'form.emailPh': 'camille@entreprise.fr',
    'form.services': 'Quels services vous intéressent ?',
    'pill.web': 'Site web',
    'pill.auto': 'Automatisation & chatbot',
    'pill.ads': 'Publicité (Ads)',
    'pill.reviews': 'Avis Google',
    'pill.video': 'Montage vidéo',
    'pill.social': 'Réseaux sociaux',
    'form.message': 'Votre projet',
    'form.messagePh': 'Partagez vos objectifs, votre calendrier ou l’URL de votre site actuel...',
    'form.submit': 'Préparer l’email du projet',
    'form.status': 'Ouvre votre messagerie avec le message pré-rempli.',
    'form.prefilled': 'Services pré-sélectionnés ci-dessus — ajoutez quelques lignes sur votre projet.',
    'form.sent': 'Votre messagerie devrait être ouverte, prête à l’envoi. Sinon, écrivez directement à hello@visora.agency.',
    'form.subjectPrefix': 'Demande de projet de',
    'form.servicesPrefix': 'Services',
    'footer.desc': 'Solutions IT, produits digitaux et croissance mesurable pilotés par une seule équipe senior.',
    'footer.navAria': 'Sections du site',
    'footer.navHead': 'Navigation',
    'footer.work': 'Solutions',
    'footer.studio': 'Le Studio',
    'footer.contactHead': 'Contact direct',
    'footer.reply': 'Réponse sous 1 jour ouvré',
    'footer.legal': '© 2026 Visora. Tous droits réservés.',
    'footer.top': 'Haut de page',
  },

  ar: {
    'meta.title': 'Visora | وكالة حلول تقنية وحضور رقمي',
    'meta.desc': 'تصمم Visora وتطوّر مواقع إلكترونية عالية الأداء، روبوتات محادثة وأتمتة بالذكاء الاصطناعي، حملات إعلانية، إدارة تقييمات جوجل، مونتاج فيديو، وإدارة شبكات التواصل ضمن فريق واحد.',
    skip: 'تخطي إلى المحتوى',
    'brand.aria': 'Visora، العودة إلى الأعلى',
    'nav.aria': 'القائمة الرئيسية',
    'nav.services': 'الخدمات',
    'nav.work': 'الحلول',
    'nav.studio': 'الاستوديو',
    'nav.process': 'منهجيتنا',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.contact': 'تواصل معنا',
    'nav.cta': 'ابدأ مشروعك',
    'nav.menuOpen': 'فتح القائمة',
    'nav.menuClose': 'إغلاق القائمة',
    'lang.aria': 'اللغة',
    'hero.pill': 'وكالة حلول تقنية وحضور رقمي',
    'hero.line1': 'نبني ونُنمّي',
    'hero.line2': 'حضورك الرقمي باحترافية',
    'hero.lead': 'المواقع الإلكترونية، الأتمتة وروبوتات المحادثة، الإعلانات الممولة، تقييمات جوجل، مونتاج الفيديو وإدارة التواصل الاجتماعي — يصممها ويديرها فريق واحد متكامل.',
    'hero.cta': 'ابدأ مشروعك',
    'hero.secondary': 'استكشف ما نبنيه',
    'screen.navCta': 'تواصل معنا',
    'screen.line1': 'حضور رقمي',
    'screen.line2': 'أقوى لعلامتك',
    'screen.sub': 'مواقع إلكترونية وأتمتة وحلول نمو متكاملة لتعزيز حضورك الرقمي.',
    'screen.cta': 'ابدأ مشروعك',
    'screen.watch': 'استعرض أعمالنا',
    'metrics.disciplines': 'تخصصات متكاملة',
    'metrics.networks': 'منصات إعلانية مُدارة',
    'metrics.automation': 'استجابة آلية للعملاء',
    'metrics.reply': 'رد مباشر من الفريق',
    'metrics.replyVal': 'أقل من 24 س',
    'platforms.aria': 'المنصات الإعلانية المُدارة',
    'platforms.label': 'قنوات الاستحواذ الإعلانية',
    'services.tag': 'خدماتنا',
    'services.title': 'كل ما تحتاجه لتتفوق رقمياً',
    'services.intro': 'اختر خدمة واحدة أو اجمع التخصصات الستة معاً. كل نظام مُصمّم ليعمل بتناغم تام تحت إشراف نفس المختصين.',
    'svc.web.title': 'المواقع والتطبيقات الإلكترونية',
    'svc.web.desc': 'مواقع سريعة ومتاجر إلكترونية وتطبيقات ويب مخصصة مصممة بوضوح كامل على الهاتف، وأداء تقني عالٍ يرفع معدل التحويل.',
    'svc.web.c1': 'تصميم وتطوير مخصص',
    'svc.web.c2': 'تجارة إلكترونية',
    'svc.web.c3': 'سرعة وأداء SEO',
    'svc.web.cta': 'خطّط لموقعك',
    'svc.web.alt': 'محطة تطوير بشاشتين تعرض شيفرة برمجية ولوحة تحليلات فورية',
    'svc.web.badge': 'هندسة برمجية · متجاوب',
    'svc.chat.bar': 'مساعد Visora · استجابة فورية',
    'svc.chat.m1': 'هل أنتم متاحون يوم السبت؟',
    'svc.chat.m2': 'نعم، من 09:00 إلى 14:00. هل أحجز لك موعداً الآن؟',
    'svc.chat.m3': '10:30 من فضلك',
    'svc.chat.m4': 'تم التأكيد. دعوة التقويم والتفاصيل في طريقها إليك.',
    'svc.chat.title': 'الأتمتة وروبوتات الذكاء الاصطناعي',
    'svc.chat.desc': 'يحصل عملاؤك على إجابات دقيقة وحجوزات فورية على مدار الساعة بينما تعمل المهام الإدارية وربط CRM تلقائياً.',
    'svc.chat.c1': 'مساعد ذكي 24/7',
    'svc.chat.c2': 'ربط أنظمة CRM',
    'svc.chat.c3': 'أتمتة العمليات',
    'svc.chat.cta': 'أتمِت عملياتك',
    'svc.ads.h1': 'توزيع الميزانية',
    'svc.ads.h2': 'تحسين مستمر',
    'svc.ads.title': 'الإعلانات الممولة والأداء',
    'svc.ads.desc': 'حملات دقيقة عبر Google وMeta وTikTok وLinkedIn مع تتبع شفاف للنتائج، حيث تتحرك الميزانية نحو القنوات الأعلى جلباً للعملاء.',
    'svc.ads.c1': 'بحث وتواصل اجتماعي',
    'svc.ads.c2': 'تتبع التحويلات',
    'svc.ads.c3': 'اختبار الإعلانات',
    'svc.ads.cta': 'أطلق حملتك',
    'svc.rev.title': 'تقييمات جوجل والسمعة الرقمية',
    'svc.rev.desc': 'دعوات آلية لطلب التقييم في اللحظة المثالية بعد الخدمة، مع ردود احترافية مستمرة تعزز ترتيبك في البحث المحلي.',
    'svc.rev.c1': 'طلبات تقييم آلية',
    'svc.rev.c2': 'ردود مُدارة باحتراف',
    'svc.rev.c3': 'تحسين البحث المحلي',
    'svc.rev.cta': 'طوّر تقييماتك',
    'svc.rev.profile': 'ملف نشاطك التجاري على جوجل',
    'svc.rev.prompt': 'شكراً لتعاملك معنا. كيف كانت تجربتك؟',
    'svc.rev.reply': 'رد موثّق نُشر عبر فريقك',
    'svc.vid.title': 'مونتاج الفيديو وما بعد الإنتاج',
    'svc.vid.desc': 'مقاطع ريلز وإعلانات وأفلام تعريفية. أرسل لنا اللقطات الخام لتستلم فيديوهات مصححة الألوان ومترجمة وجاهزة للنشر.',
    'svc.vid.c1': 'ريلز وشورتس',
    'svc.vid.c2': 'فيديوهات إعلانية',
    'svc.vid.c3': 'ألوان وصوت احترافي',
    'svc.vid.cta': 'أرسل لقطاتك',
    'svc.vid.badge': '00:14:08 · تلوين 4K',
    'svc.soc.alt': 'هاتف ذكي على سطح داكن يعرض مجلداً لتطبيقات التواصل الاجتماعي',
    'svc.soc.badge': 'خطة محتوى · متعددة القنوات',
    'svc.soc.title': 'إدارة شبكات التواصل',
    'svc.soc.desc': 'خطة نشر منظمة، توجه بصري متزن يعكس هوية علامتك، وإدارة يومية للتعليقات والرسائل.',
    'svc.soc.c1': 'تقويم محتوى',
    'svc.soc.c2': 'توجيه بصري',
    'svc.soc.c3': 'إدارة التفاعل',
    'svc.soc.cta': 'خطّط لمحتواك',
    'lab.tag': 'المختبر التفاعلي',
    'lab.title': 'جرّب ما نُهندسه مباشرة هنا',
    'lab.intro': 'بدلاً من اللقطات الثابتة، تفاعل مع ثلاث تجارب حيّة للمواقع والمساعدات الذكية ومنظومات النمو التي نبنيها.',
    'lab.tablistAria': 'تجارب القدرات التفاعلية',
    'lab.tab.web': '01 · الموقع والسرعة',
    'lab.tab.ai': '02 · المساعد الذكي الحي',
    'lab.tab.growth': '03 · مُصمّم منظومة النمو',
    'lab.web.modeAria': 'وضع معاينة الموقع',
    'lab.web.legacy': 'قالب تقليدي',
    'lab.web.visora': 'معيار Visora',
    'lab.web.deviceAria': 'معاينة الجهاز',
    'lab.web.desktop': 'حاسوب',
    'lab.web.mobile': 'هاتف',
    'lab.web.replay': 'إعادة اختبار السرعة',
    'lab.web.loadingLegacy': 'جارٍ تحميل 38 سكربت و4.2 ميجابايت من الوسائط…',
    'lab.web.legacyBanner': 'صورة ضخمة 4.2 ميجابايت · اهتزاز تخطيط CLS +0.34',
    'lab.web.popupTag': 'انتظر! خصم 10%',
    'lab.web.popupClose': 'إغلاق النافذة التجريبية',
    'lab.web.legacyPopup': 'اشترك قبل التصفح — نافذة تحجب المحتوى',
    'lab.web.cookieBar': 'شريط ملفات الارتباط + 6 أدوات تتبع ثقيلة قيد التحميل…',
    'lab.web.vPill': 'احجز الآن',
    'lab.web.vKicker': 'وضوح فوري · ثبات تخطيط 0.00',
    'lab.web.vTitle': 'قيمة عالية الثقة من اللحظة الأولى، مُصممة للتحويل على الهاتف',
    'lab.web.vCta': 'ابدأ طلبك',
    'lab.web.vWidget': 'حجز فوري',
    'lab.web.slotsAria': 'مواعيد الحجز التجريبية',
    'lab.web.slotResp': 'استجابة 12 مللي ث',
    'lab.web.badgeFast': '0.6ث LCP',
    'lab.web.badgeSeo': 'SEO تقني',
    'lab.web.badgeA11y': 'WCAG AA',
    'lab.web.reqVisora': '9 طلبات · 310 كيلوبايت',
    'lab.web.reqLegacy': '64 طلباً · 4.9 ميجابايت',
    'lab.web.reqLoading': 'جارٍ جلب 64 طلباً…',
    'lab.web.clsVisora': 'CLS 0.00 · ثابت تماماً',
    'lab.web.clsLegacy': 'CLS 0.34 · اهتزاز تخطيط',
    'lab.web.auditHead': 'مؤشرات LIGHTHOUSE وCORE WEB VITALS',
    'lab.web.verdictPass': 'ناجح · مؤشرات ويب مثالية',
    'lab.web.verdictFail': 'فشل · خطر ارتداد مرتفع',
    'lab.web.verdictRun': 'جارٍ قياس التحميل…',
    'lab.web.gPerf': 'الأداء',
    'lab.web.gSeo': 'تحسين البحث',
    'lab.web.gA11y': 'إتاحة الوصول',
    'lab.web.gBp': 'أفضل الممارسات',
    'lab.web.cwvLcp': 'أكبر عنصر (LCP)',
    'lab.web.cwvCls': 'ثبات التخطيط (CLS)',
    'lab.web.cwvInp': 'سرعة الاستجابة (INP)',
    'lab.web.cwvWeight': 'وزن الصفحة',
    'lab.web.vDiff1': 'شيفرة HTML/CSS مخصصة ونظيفة دون قوالب ثقيلة',
    'lab.web.vDiff2': 'وسائط WebP محمّلة مسبقاً وأبعاد ثابتة تمنع أي اهتزاز',
    'lab.web.vDiff3': 'مسار تحويل مباشر على الهاتف يعظّم عائد الإعلانات الممولة',
    'lab.web.lDiff1': 'إضافات القوالب الثقيلة تؤخر عرض الصفحة لثوانٍ على الهاتف',
    'lab.web.lDiff2': 'الصور الضخمة والنوافذ المتأخرة تدفع العناصر أثناء النقر (CLS 0.34)',
    'lab.web.lDiff3': 'بطء التحميل يُهدر نقرات الإعلانات قبل أن يرى العميل عرضك',
    'lab.web.cta': 'طوّر موقعك الآن',
    'lab.ai.header': 'مساعد Visora الذكي · محاكاة حيّة',
    'lab.ai.reset': 'إعادة ضبط',
    'lab.ai.pick': 'اضغط على رسالة عميل لتجربة استجابة المساعد:',
    'lab.ai.welcome': 'أهلاً بك! أنا المساعد الآلي من Visora. اختر أي سؤال أدناه لمشاهدة الرد الفوري وتنفيذ خطوات الأتمتة الخلفية مباشرة.',
    'lab.ai.p1': 'هل يمكنني حجز استشارة يوم السبت الساعة 10:30؟',
    'lab.ai.p2': 'نحتاج موقعاً إلكترونياً وإعلانات ومونتاج فيديو معاً.',
    'lab.ai.p3': 'هل يستطيع المساعد الرد بالعربية والإنجليزية والفرنسية؟',
    'lab.ai.r1': 'موعد السبت الساعة 10:30 متاح بالفعل. قمت بحجز الموعد وإرسال دعوة التقويم — هل تود مشاركة رابط موقعك الحالي قبل الاجتماع؟',
    'lab.ai.r2': 'نعم، يدير فريقنا تطوير الموقع والحملات الإعلانية ومونتاج الفيديو ضمن خطة واحدة متماسكة. مدة الإطلاق عادةً من 3 إلى 5 أسابيع مع معاينات أسبوعية.',
    'lab.ai.r3': 'بكل تأكيد! يتعرّف المساعد الذكي تلقائياً على لغة الزائر ويرد بطلاقة بالعربية والإنجليزية والفرنسية مع دعم كامل لاتجاه RTL ومزامنة فورية مع نظام CRM.',
    'lab.ai.traceHead': 'سجل الأتمتة الخلفية المباشر',
    'lab.ai.idle': 'جاهز للتنفيذ',
    'lab.ai.running': 'جارٍ التنفيذ...',
    'lab.ai.complete': 'اكتمل التدفق',
    'lab.ai.s1t': 'تحليل النية واللغة تلقائياً',
    'lab.ai.s1d': 'يحدد نوع الطلب والأولوية ولغة العميل في أقل من 200 مللي ثانية.',
    'lab.ai.s2t': 'مزامنة ملف العميل مع CRM',
    'lab.ai.s2d': 'ينشئ سجلاً منظماً يتضمن الوسوم وملخص المحادثة.',
    'lab.ai.s3t': 'تنفيذ الإجراء المطلوب',
    'lab.ai.s3d': 'يتحقق من المواعيد المتاحة أو يرفق نطاق الخدمات المناسب.',
    'lab.ai.s4t': 'إرسال تنبيه فوري للفريق',
    'lab.ai.s4d': 'يرسل ملخصاً واضحاً إلى البريد الإلكتروني أو Slack أو واتساب.',
    'lab.ai.d1_book': 'النية: حجز موعد · السبت 10:30 · اللغة: العربية',
    'lab.ai.d2_book': 'تم إنشاء ملف العميل #VS-482 في CRM · المرحلة: استشارة',
    'lab.ai.d3_book': 'التقويم: تم تأكيد 10:30 وإرسال الدعوة تلقائياً',
    'lab.ai.d4_book': 'تم إرسال تنبيه فوري للفريق عبر البريد وواتساب',
    'lab.ai.d1_bundle': 'النية: باقة متكاملة · موقع + إعلانات + فيديو',
    'lab.ai.d2_bundle': 'تم وسم العميل #VS-483: منظومة نمو شاملة',
    'lab.ai.d3_bundle': 'تم إرفاق خطة تنفيذ 3–5 أسابيع ورابط حجز مكالمة',
    'lab.ai.d4_bundle': 'تم التوجيه مباشرة لقادة الهندسة والإعلانات',
    'lab.ai.d1_lang': 'النية: دعم متعدد اللغات · AR / EN / FR',
    'lab.ai.d2_lang': 'تم تحديث ملف #VS-484 · التفضيل: متعدد اللغات + RTL',
    'lab.ai.d3_lang': 'تم تفعيل قاعدة المعرفة المحلية ونبرة العلامة',
    'lab.ai.d4_lang': 'تم حفظ الملخص بالكامل دون أي تدخل يدوي',
    'lab.ai.cta': 'أتمِت استقطاب عملائك',
    'lab.sim.pick': 'فعّل العناصر التي تريدها ضمن منظومتك',
    'lab.sim.l1t': 'موقع عالي التحويل',
    'lab.sim.l1d': 'صفحات سريعة وتتبع دقيق',
    'lab.sim.l2t': 'إعلانات متعددة القنوات',
    'lab.sim.l2d': 'Google وMeta وTikTok وLinkedIn',
    'lab.sim.l3t': 'مساعد ذكي 24/7',
    'lab.sim.l3d': 'ردود فورية وحجوزات ومزامنة CRM',
    'lab.sim.l4t': 'فيديو قصير وتواصل اجتماعي',
    'lab.sim.l4d': 'ريلز وإعلانات وخطة نشر',
    'lab.sim.l5t': 'تقييمات جوجل الآلية',
    'lab.sim.l5d': 'دعوات بعد الخدمة وتحسين البحث المحلي',
    'lab.sim.outHead': 'تشخيص تغطية المنظومة',
    'lab.sim.activeSuffix': 'مفعّلة',
    'lab.sim.b1': 'الوصول والزيارات المستهدفة',
    'lab.sim.b2': 'تحويل الزوار إلى عملاء محتملين',
    'lab.sim.b3': 'الثقة والسمعة المحلية',
    'lab.sim.b4': 'القياس وتماسك المنظومة',
    'lab.sim.lvlStrong': 'قوي جداً',
    'lab.sim.lvlSolid': 'متين',
    'lab.sim.lvlFocused': 'مركّز',
    'lab.sim.lvlIdle': 'غير مفعّل',
    'lab.sim.lvlInstant': 'فوري 24/7',
    'lab.sim.lvlStandard': 'نموذج فقط',
    'lab.sim.lvlCompound': 'متنامٍ',
    'lab.sim.lvlEndToEnd': 'شامل بالكامل',
    'lab.sim.lvlModular': 'مرن',
    'lab.sim.summaryFull': 'تغطية كاملة لمسار العميل: الإعلانات والريلز تجلب الزيارات، الموقع والمساعد الذكي يحولانها على مدار الساعة، والتقييمات الآلية تضاعف الثقة.',
    'lab.sim.summaryGrowth': 'منظومة متوازنة تجمع بين بنية التحويل القوية والاستحواذ النشط تحت إشراف فريق واحد.',
    'lab.sim.summaryFocus': 'نطاق مركّز ومحدد — مثالي لمعالجة أولويتك الأهم أولاً قبل التوسع لبقية القنوات.',
    'lab.sim.summaryEmpty': 'فعّل عنصراً أو أكثر على اليمين لمعاينة كيف تتكامل العناصر في منظومتك.',
    'lab.sim.cta': 'اطلب هذه المنظومة المخصصة',
    'tag.website': 'موقع إلكتروني',
    'tag.webapp': 'تطبيق ويب',
    'tag.automation': 'أتمتة',
    'tag.linkedinAds': 'إعلانات LinkedIn',
    'tag.social': 'تواصل اجتماعي',
    'tag.reviews': 'تقييمات جوجل',
    'tag.video': 'مونتاج فيديو',
    'tag.tiktokAds': 'إعلانات TikTok',
    'studio.tag': 'الاستوديو',
    'studio.title': 'شريك واحد متكامل، بلا تشتّت',
    'studio.lead': 'تفقد الشركات النامية الكثير من الوقت والاتساق عند التعامل مع مطورين ومسوقين ومصممين منفصلين. تجمع Visora الهندسة وتوجيه العلامة والاستحواذ في سير عمل واحد منضبط.',
    'studio.p1.title': 'تواصل مباشر مع خبراء المشروع',
    'studio.p1.desc': 'تعمل مباشرة مع المهندسين والمصممين والاستراتيجيين الذين يبنون أنظمتك دون وسطاء أو تعقيد.',
    'studio.p2.title': 'هوية متماسكة وبنية تقنية موحّدة',
    'studio.p2.desc': 'يتشارك موقعك وإعلاناتك وأتمتة CRM وحسابات التواصل هوية بصرية واحدة ومنظومة قياس مترابطة.',
    'studio.p3.title': 'ملكية كاملة بنسبة 100% منذ اليوم الأول',
    'studio.p3.desc': 'تبقى جميع الأكواد والنطاقات والتحليلات والحسابات الإعلانية وملفات المشاريع مسجلة باسم شركتك بالكامل.',
    'studio.img1Alt': 'قاعة اجتماعات معمارية من الخرسانة والزجاج بإضاءة طبيعية حول طاولة خشبية',
    'studio.img2Alt': 'ممر استوديو عصري بجدران زجاجية وإطارات فولاذية سوداء',
    'studio.caption': 'الاستراتيجية، الهندسة والتوجيه الإبداعي',
    'process.tag': 'منهجيتنا',
    'process.title': 'منهجية تنفيذ واضحة من أربع مراحل',
    'process.intro': 'محطات منظمة، معاينات حية مستمرة، وتسليم شفاف من مرحلة التدقيق الأولى حتى النمو طويل الأمد.',
    'process.s1.title': 'الاستكشاف',
    'process.s1.desc': 'نراجع حضورك الحالي ونحدد الأهداف التجارية بدقة لنرسم خريطة التحسينات الأعلى أثراً.',
    'process.s1.out': 'تدقيق وخارطة طريق',
    'process.s2.title': 'البناء',
    'process.s2.desc': 'نصمم ونطوّر ونربط موقعك وأنظمة الأتمتة والتتبع مع إطلاعك على التقدم الفعلي خطوة بخطوة.',
    'process.s2.out': 'تصميم وهندسة',
    'process.s3.title': 'النمو',
    'process.s3.desc': 'نطلق الحملات الإعلانية ونفعّل أنظمة التقييم والتواصل الاجتماعي ونحسّن مسارات التحويل بالأرقام.',
    'process.s3.out': 'إطلاق واستحواذ',
    'process.s4.title': 'الدعم المستمر',
    'process.s4.desc': 'نبقى إلى جانبك للحفاظ على الأداء وإضافة صفحات أو أتمتة جديدة ومواصلة تطوير قنواتك.',
    'process.s4.out': 'دعم ومتابعة شهرية',
    'faq.tag': 'الأسئلة الشائعة',
    'faq.title': 'إجابات واضحة قبل أن نبدأ',
    'faq.introPrefix': 'هل لديك سؤال تقني أو استفسار خاص بنطاق المشروع؟ راسلنا مباشرة على',
    'faq.q1': 'هل يمكننا البدء بخدمة واحدة بدلاً من باقة كاملة؟',
    'faq.a1': 'نعم بالتأكيد. يبدأ العديد من عملائنا بتطوير الموقع أو بناء أتمتة محددة أو قناة إعلانية واحدة، ثم يتوسعون لباقي الخدمات بعد رؤية النتائج.',
    'faq.q2': 'كم يستغرق عادةً تنفيذ موقع إلكتروني أو نظام أتمتة؟',
    'faq.a2': 'تُطلق المواقع التسويقية وروبوتات المحادثة عادةً خلال أسبوعين إلى 4 أسابيع، بينما تستغرق تطبيقات الويب المخصصة أو أنظمة الإطلاق المتكاملة من 5 إلى 8 أسابيع مع معاينات أسبوعية.',
    'faq.q3': 'هل نمتلك كامل حقوق الموقع والشيفرة البرمجية والحسابات الإعلانية؟',
    'faq.a3': 'بالكامل. يتم إعداد النطاق والاستضافة ومستودع الكود وأدوات التحليل والحسابات الإعلانية ببيانات شركتك لضمان ملكيتك الدائمة لكافة الأصول والبيانات.',
    'faq.q4': 'كيف تسير آلية مونتاج الفيديو وإدارة الشبكات الاجتماعية؟',
    'faq.a4': 'ترفع اللقطات الخام في مجلد عمل مشترك، ونتولى نحن المونتاج وتصحيح الألوان والترجمة والجدولة والرد على التعليقات وفق خطة شهرية متفق عليها.',
    'faq.q5': 'ما الذي يشمله الدعم والصيانة بعد الإطلاق؟',
    'faq.a5': 'نقدم باقات دعم شهرية منظمة تشمل مراقبة الأداء والتحديثات التقنية وإضافة صفحات جديدة وتحسين الحملات وتطوير الأتمتة بوقت استجابة أقل من 24 ساعة.',
    'contact.tag': 'تواصل معنا',
    'contact.title': 'لنبنِ حضورك الرقمي معاً',
    'contact.introPrefix': 'أخبرنا بما تحتاجه في سطور قليلة، أو راسلنا مباشرة على',
    'contact.introSuffix': 'نرد خلال يوم عمل واحد.',
    'contact.imgAlt': 'مساحة عمل زجاجية مشرقة بحاسوب محمول مطلة على المدينة',
    'form.name': 'الاسم',
    'form.namePh': 'كريم المنصوري',
    'form.email': 'البريد الإلكتروني للعمل',
    'form.emailPh': 'karim@company.com',
    'form.services': 'ما الخدمات التي تهتم بها؟',
    'pill.web': 'موقع إلكتروني',
    'pill.auto': 'أتمتة وشات بوت',
    'pill.ads': 'إعلانات ممولة',
    'pill.reviews': 'تقييمات جوجل',
    'pill.video': 'مونتاج فيديو',
    'pill.social': 'تواصل اجتماعي',
    'form.message': 'ملخص المشروع',
    'form.messagePh': 'شاركنا أهدافك أو الجدول الزمني أو رابط موقعك الحالي...',
    'form.submit': 'تجهيز رسالة المشروع',
    'form.status': 'يفتح تطبيق البريد الإلكتروني لديك والرسالة جاهزة للإرسال.',
    'form.prefilled': 'تم تحديد الخدمات تلقائياً أعلاه — أضف نبذة قصيرة عن مشروعك.',
    'form.sent': 'من المفترض أن تطبيق البريد مفتوح الآن وجاهز للإرسال. إذا لم يُفتح، راسلنا على hello@visora.agency.',
    'form.subjectPrefix': 'استفسار مشروع من',
    'form.servicesPrefix': 'الخدمات',
    'footer.desc': 'حلول تقنية ومنتجات رقمية ونمو قابل للقياس بإشراف فريق واحد متكامل.',
    'footer.navAria': 'أقسام الموقع',
    'footer.navHead': 'التنقل',
    'footer.work': 'الحلول',
    'footer.studio': 'الاستوديو',
    'footer.contactHead': 'تواصل مباشر',
    'footer.reply': 'الرد خلال يوم عمل واحد',
    'footer.legal': '© 2026 Visora. جميع الحقوق محفوظة.',
    'footer.top': 'العودة للأعلى',
  },
};

let activeLang = 'en';
const t = (key) => TRANSLATIONS[activeLang]?.[key] ?? TRANSLATIONS.en[key] ?? '';

// Navigation
const nav = $('.nav');
const menuBtn = $('.menu-btn');
const menu = $('#menu');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? t('nav.menuClose') : t('nav.menuOpen'));
};
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

const onScroll = () => nav.classList.toggle('stuck', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const spy = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    setCurrent($(`#menu a[href="#${target.id}"]`), isIntersecting);
  }
}, { rootMargin: '-40% 0px -55%' });
$$('main section[id]').forEach((s) => spy.observe(s));

const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Open the hero laptop once the loader has lifted and it is on screen
const laptop = $('.laptop');
const openLaptop = new IntersectionObserver(([{ isIntersecting }]) => {
  if (!isIntersecting) return;
  laptop.classList.add('open');
  openLaptop.disconnect();
}, { threshold: 0.35 });
// Loader: lifts when the page has loaded (3s at most), after its logo has had time to assemble
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const ready = Promise.all([
  Promise.race([new Promise((done) => addEventListener('load', done, { once: true })), wait(3000)]),
  wait(calm.matches ? 0 : 1100),
]).then(() => {
  document.documentElement.classList.remove('loading');
});
ready.then(() => openLaptop.observe(laptop));

// Count the first number in an element up from zero; returns the function that starts it
const counter = (el) => {
  const end = el.textContent;
  const [num] = end.match(/\d+(\.\d+)?/);
  const decimals = num.split('.')[1]?.length ?? 0;
  const pad = num.startsWith('0') ? '0' : '\u2007'; // figure space keeps the width steady
  const delay = el.closest('.metrics, .demo') ? 750 : 200;
  let shown;
  const draw = (progress) => {
    shown = progress < 1 ? end.replace(num, (num * progress).toFixed(decimals).padStart(num.length, pad)) : end;
    el.textContent = shown;
  };
  draw(0);
  return () => {
    const start = performance.now() + delay;
    const tick = (now) => {
      if (el.textContent !== shown) return; // a language switch rewrote it
      const p = Math.min(Math.max((now - start) / 1600, 0), 1);
      draw(1 - (1 - p) ** 3);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
};

// Play service demos and counters when at least half of them is on screen
const playOnView = () => {
  const counters = new Map(calm.matches ? [] : $$('.metrics dd, .ads-row span, .ask-score, .card-index, .pillar-num, .step-num')
    .map((el) => [el, counter(el)]));
  const play = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      target.classList.add('play');
      [target, ...target.querySelectorAll('span')].forEach((el) => counters.get(el)?.());
      play.unobserve(target);
    });
  }, { threshold: 0.5 });
  const targets = [...$$('.demo'), ...[...counters.keys()].filter((el) => !el.closest('.demo'))];
  ready.then(() => targets.forEach((el) => play.observe(el)));
};

// Reveal on scroll across all sections
const revealTargets = $$('[data-reveal]');
const reveal = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
    target.style.setProperty('--d', `${Math.min(i, 6) * 0.075}s`);
    target.classList.add('in');
    reveal.unobserve(target);
  });
}, { rootMargin: '0px 0px -32px 0px', threshold: 0.04 });
ready.then(() => revealTargets.forEach((el) => reveal.observe(el)));

// Guarantee elements at the very bottom of the page reveal when reaching the footer
const revealAtBottom = () => {
  if (scrollY + innerHeight < document.documentElement.scrollHeight - 24) return;
  revealTargets.forEach((el, i) => {
    if (el.classList.contains('in')) return;
    el.style.setProperty('--d', `${Math.min(i, 4) * 0.06}s`);
    el.classList.add('in');
    reveal.unobserve(el);
  });
};
addEventListener('scroll', revealAtBottom, { passive: true });
revealAtBottom();

// Subtle spotlight on service cards
$$('.card').forEach((card) => card.addEventListener('pointermove', (e) => {
  const box = card.getBoundingClientRect();
  card.style.setProperty('--x', `${e.clientX - box.left}px`);
  card.style.setProperty('--y', `${e.clientY - box.top}px`);
}));

// Accessible Tabs (Capability Lab)
$$('[data-tabs]').forEach((shell) => {
  const tablist = shell.querySelector('[role="tablist"]');
  const tabs = [...shell.querySelectorAll('[role="tab"]')];
  const panels = [...shell.querySelectorAll('[role="tabpanel"]')];

  const activate = (nextTab, focusTab = false) => {
    const key = nextTab.dataset.tab;
    tabs.forEach((tab) => {
      const selected = tab === nextTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      const match = panel.dataset.panel === key;
      panel.hidden = match ? false : 'until-found';
    });
    nextTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (focusTab) nextTab.focus();
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (e) => {
      const isRtl = document.documentElement.dir === 'rtl';
      const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
      const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';
      let targetIdx = null;
      if (e.key === nextKey) targetIdx = (idx + 1) % tabs.length;
      else if (e.key === prevKey) targetIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') targetIdx = 0;
      else if (e.key === 'End') targetIdx = tabs.length - 1;
      if (targetIdx === null) return;
      e.preventDefault();
      activate(tabs[targetIdx], true);
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      const owner = tabs.find((tab) => tab.dataset.tab === panel.dataset.panel);
      if (owner) activate(owner);
    });
  });

  if (tablist && !CSS.supports('animation-timeline', 'scroll()') && tabs.length > 1) {
    const [first, last] = [tabs[0], tabs[tabs.length - 1]];
    const edgeObserver = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        tablist.style.setProperty(target === first ? '--fade-start' : '--fade-end', intersectionRatio < 1 ? '2.5rem' : '0px');
      }
    }, { root: tablist, threshold: 1, rootMargin: '1px' });
    edgeObserver.observe(first);
    edgeObserver.observe(last);
  }
});

// Lab 1: Enhanced Website & Speed Benchmark Sandbox
const WEB_PROFILES = {
  visora: {
    scores: { perf: 99, seo: 100, a11y: 100, bp: 100 },
    lcp: '0.62s',
    cls: '0.00',
    inp: '12ms',
    weight: '310 KB',
    targetSec: 0.62,
  },
  legacy: {
    scores: { perf: 48, seo: 68, a11y: 71, bp: 64 },
    lcp: '4.82s',
    cls: '0.34',
    inp: '340ms',
    weight: '4.9 MB',
    targetSec: 4.82,
  },
};

let activeWebMode = 'visora';
let activeWebDevice = 'desktop';
let activeBookingSlot = '10:30';
let webTimers = [];
let webRaf = null;
const gaugeRafs = new Map();
const gaugeCurrent = { perf: 99, seo: 100, a11y: 100, bp: 100 };

const clearWebAnim = () => {
  webTimers.forEach((id) => clearTimeout(id));
  webTimers = [];
  if (webRaf) {
    cancelAnimationFrame(webRaf);
    webRaf = null;
  }
  gaugeRafs.forEach((id) => cancelAnimationFrame(id));
  gaugeRafs.clear();
};

const scoreTier = (n) => (n >= 90 ? 'good' : n >= 50 ? 'warn' : 'poor');

const resetGaugesToZero = () => {
  Object.keys(gaugeCurrent).forEach((key) => {
    const prev = gaugeRafs.get(key);
    if (prev) cancelAnimationFrame(prev);
    gaugeRafs.delete(key);
    const gauge = $(`[data-gauge="${key}"]`);
    const valEl = $(`[data-gauge-val="${key}"]`);
    gaugeCurrent[key] = 0;
    if (gauge) {
      gauge.style.setProperty('--score', '0');
      gauge.dataset.tier = activeWebMode === 'visora' ? 'good' : 'warn';
    }
    if (valEl) valEl.textContent = '0';
  });
};

const applyGauges = (targetScores, animate = false) => {
  Object.entries(targetScores).forEach(([key, endVal]) => {
    const prev = gaugeRafs.get(key);
    if (prev) cancelAnimationFrame(prev);
    gaugeRafs.delete(key);
    const gauge = $(`[data-gauge="${key}"]`);
    const valEl = $(`[data-gauge-val="${key}"]`);
    if (!gauge || !valEl) return;
    gauge.style.setProperty('--score', String(endVal));
    gauge.dataset.tier = scoreTier(endVal);
    if (!animate || calm.matches) {
      gaugeCurrent[key] = endVal;
      valEl.textContent = String(endVal);
      return;
    }
    const startVal = gaugeCurrent[key] ?? 0;
    const startTime = performance.now();
    const duration = 640;
    const step = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - p) ** 3;
      const cur = Math.round(startVal + (endVal - startVal) * eased);
      gaugeCurrent[key] = cur;
      valEl.textContent = String(cur);
      if (p < 1) gaugeRafs.set(key, requestAnimationFrame(step));
      else gaugeRafs.delete(key);
    };
    gaugeRafs.set(key, requestAnimationFrame(step));
  });
};

const renderSlotStatus = () => {
  $$('[data-slot]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.slot === activeBookingSlot));
  });
  const el = $('[data-slot-status]');
  if (el) el.textContent = `${activeBookingSlot} · ${t('lab.web.slotResp')}`;
};

const renderWebStatic = () => {
  const grid = $('.lab-web-grid');
  if (!grid) return;
  const isVisora = activeWebMode === 'visora';
  const profile = WEB_PROFILES[activeWebMode];

  grid.dataset.mode = activeWebMode;
  grid.dataset.device = activeWebDevice;
  $$('[data-web-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.webMode === activeWebMode)));
  $$('[data-web-device]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.webDevice === activeWebDevice)));

  const loader = $('[data-web-loader]');
  const legacyView = grid.querySelector('.mock-legacy');
  const visoraView = grid.querySelector('.mock-visora');
  if (loader) loader.hidden = true;
  if (legacyView) legacyView.hidden = isVisora;
  if (visoraView) visoraView.hidden = !isVisora;

  $('[data-legacy-banner]')?.setAttribute('data-collapsed', 'false');
  $('[data-legacy-popup]')?.setAttribute('data-visible', 'true');
  $('[data-legacy-cookie]')?.setAttribute('data-visible', 'true');

  $('[data-web-progress]')?.style.setProperty('--prog', '1');
  const timerEl = $('[data-web-timer]');
  if (timerEl) timerEl.textContent = profile.lcp;
  const reqEl = $('[data-web-req]');
  if (reqEl) reqEl.textContent = t(isVisora ? 'lab.web.reqVisora' : 'lab.web.reqLegacy');
  const clsEl = $('[data-web-cls]');
  if (clsEl) clsEl.textContent = t(isVisora ? 'lab.web.clsVisora' : 'lab.web.clsLegacy');
  const verdictEl = $('[data-web-verdict]');
  if (verdictEl) verdictEl.textContent = t(isVisora ? 'lab.web.verdictPass' : 'lab.web.verdictFail');

  $('[data-cwv="lcp"]').textContent = profile.lcp;
  $('[data-cwv="cls"]').textContent = profile.cls;
  $('[data-cwv="inp"]').textContent = profile.inp;
  $('[data-cwv="weight"]').textContent = profile.weight;

  const prefix = isVisora ? 'vDiff' : 'lDiff';
  for (let i = 1; i <= 3; i += 1) {
    const li = $(`[data-web-diff="${i}"]`);
    if (li) li.textContent = t(`lab.web.${prefix}${i}`);
  }

  applyGauges(profile.scores, false);
  renderSlotStatus();
};

const runWebSimulation = () => {
  const grid = $('.lab-web-grid');
  if (!grid) return;
  clearWebAnim();
  if (calm.matches) {
    renderWebStatic();
    return;
  }

  const isVisora = activeWebMode === 'visora';
  const profile = WEB_PROFILES[activeWebMode];
  const loader = $('[data-web-loader]');
  const loadMsg = $('[data-web-load-msg]');
  const legacyView = grid.querySelector('.mock-legacy');
  const visoraView = grid.querySelector('.mock-visora');
  const progressBar = $('[data-web-progress]');
  const timerEl = $('[data-web-timer]');
  const reqEl = $('[data-web-req]');
  const clsEl = $('[data-web-cls]');
  const verdictEl = $('[data-web-verdict]');

  grid.dataset.mode = activeWebMode;
  $$('[data-web-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.webMode === activeWebMode)));
  if (legacyView) legacyView.hidden = isVisora;
  if (visoraView) visoraView.hidden = !isVisora;

  const prefix = isVisora ? 'vDiff' : 'lDiff';
  for (let i = 1; i <= 3; i += 1) {
    const li = $(`[data-web-diff="${i}"]`);
    if (li) li.textContent = t(`lab.web.${prefix}${i}`);
  }

  const simDuration = isVisora ? 560 : 2100;
  const start = performance.now();

  if (verdictEl) verdictEl.textContent = t('lab.web.verdictRun');
  progressBar?.style.setProperty('--prog', '0.06');

  const tickTimer = (now) => {
    const p = Math.min((now - start) / simDuration, 1);
    const eased = isVisora ? 1 - (1 - p) ** 2 : p;
    if (timerEl) timerEl.textContent = `${(profile.targetSec * eased).toFixed(2)}s`;
    progressBar?.style.setProperty('--prog', String(Math.max(0.06, eased)));
    if (p < 1) {
      webRaf = requestAnimationFrame(tickTimer);
    } else {
      webRaf = null;
      if (timerEl) timerEl.textContent = profile.lcp;
      if (verdictEl) verdictEl.textContent = t(isVisora ? 'lab.web.verdictPass' : 'lab.web.verdictFail');
    }
  };
  webRaf = requestAnimationFrame(tickTimer);

  if (isVisora) {
    if (loader) loader.hidden = true;
    if (reqEl) reqEl.textContent = t('lab.web.reqVisora');
    if (clsEl) clsEl.textContent = t('lab.web.clsVisora');
    $('[data-cwv="lcp"]').textContent = profile.lcp;
    $('[data-cwv="cls"]').textContent = profile.cls;
    $('[data-cwv="inp"]').textContent = profile.inp;
    $('[data-cwv="weight"]').textContent = profile.weight;
    resetGaugesToZero();
    webTimers.push(setTimeout(() => applyGauges(profile.scores, true), 45));
    renderSlotStatus();
    return;
  }

  // Legacy sluggish load progression: blocking scripts -> layout shift -> popup & cookie bar
  resetGaugesToZero();
  const banner = $('[data-legacy-banner]');
  const popup = $('[data-legacy-popup]');
  const cookie = $('[data-legacy-cookie]');
  banner?.setAttribute('data-collapsed', 'true');
  popup?.setAttribute('data-visible', 'false');
  cookie?.setAttribute('data-visible', 'false');

  if (loadMsg) loadMsg.textContent = t('lab.web.loadingLegacy');
  if (loader) loader.hidden = false;
  if (reqEl) reqEl.textContent = t('lab.web.reqLoading');
  if (clsEl) clsEl.textContent = 'CLS 0.00';

  webTimers.push(
    setTimeout(() => {
      if (loader) loader.hidden = true;
    }, 620),
    setTimeout(() => {
      banner?.setAttribute('data-collapsed', 'false');
      if (clsEl) clsEl.textContent = t('lab.web.clsLegacy');
    }, 1220),
    setTimeout(() => {
      popup?.setAttribute('data-visible', 'true');
      cookie?.setAttribute('data-visible', 'true');
      if (reqEl) reqEl.textContent = t('lab.web.reqLegacy');
      $('[data-cwv="lcp"]').textContent = profile.lcp;
      $('[data-cwv="cls"]').textContent = profile.cls;
      $('[data-cwv="inp"]').textContent = profile.inp;
      $('[data-cwv="weight"]').textContent = profile.weight;
      applyGauges(profile.scores, true);
    }, 1780),
  );
};

$$('[data-web-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeWebMode = btn.dataset.webMode;
    runWebSimulation();
  });
});

$$('[data-web-device]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeWebDevice = btn.dataset.webDevice;
    const grid = $('.lab-web-grid');
    if (grid) grid.dataset.device = activeWebDevice;
    $$('[data-web-device]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.webDevice === activeWebDevice)));
  });
});

$('[data-web-replay]')?.addEventListener('click', runWebSimulation);

$$('[data-slot]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeBookingSlot = btn.dataset.slot;
    renderSlotStatus();
  });
});

$('[data-popup-close]')?.addEventListener('click', () => {
  $('[data-legacy-popup]')?.setAttribute('data-visible', 'false');
});

// Lab 2: Live Interactive AI Agent + Backend Trace
const aiLog = $('[data-ai-log]');
const aiState = $('[data-ai-state]');
const aiSteps = $$('[data-ai-steps] li');
const aiPromptBtns = $$('[data-ai-prompt]');
let aiHistory = [];
let aiLastPrompt = null;
let aiBusy = false;
let aiTimers = [];

const clearAiTimers = () => {
  aiTimers.forEach((id) => clearTimeout(id));
  aiTimers = [];
};

const renderAiChat = () => {
  if (!aiLog) return;
  aiLog.replaceChildren();
  aiHistory.forEach(({ role, key }) => {
    const p = document.createElement('p');
    p.className = `chat-msg ${role}`;
    p.textContent = t(key);
    aiLog.append(p);
  });
  aiLog.scrollTop = aiLog.scrollHeight;
};

const resetAiTrace = () => {
  if (aiState) {
    aiState.textContent = t('lab.ai.idle');
    aiState.removeAttribute('data-active');
  }
  aiSteps.forEach((li, i) => {
    li.removeAttribute('data-state');
    const detail = li.querySelector(`[data-step-detail="${i}"]`);
    const ms = li.querySelector(`[data-step-ms="${i}"]`);
    if (detail) detail.textContent = t(`lab.ai.s${i + 1}d`);
    if (ms) ms.textContent = '—';
  });
};

const renderAiTraceDone = (promptKey) => {
  const latencies = ['118ms', '204ms', '296ms', '380ms'];
  if (aiState) {
    aiState.textContent = t('lab.ai.complete');
    aiState.setAttribute('data-active', 'true');
  }
  aiSteps.forEach((li, i) => {
    li.dataset.state = 'done';
    const detail = li.querySelector(`[data-step-detail="${i}"]`);
    const ms = li.querySelector(`[data-step-ms="${i}"]`);
    if (detail) detail.textContent = t(`lab.ai.d${i + 1}_${promptKey}`);
    if (ms) ms.textContent = latencies[i];
  });
};

const initAiLab = () => {
  clearAiTimers();
  aiBusy = false;
  aiLastPrompt = null;
  aiHistory = [{ role: 'bot', key: 'lab.ai.welcome' }];
  aiPromptBtns.forEach((b) => b.removeAttribute('aria-disabled'));
  renderAiChat();
  resetAiTrace();
};

const runAiPrompt = (promptKey) => {
  if (aiBusy || !aiLog) return;
  const promptMap = { book: ['lab.ai.p1', 'lab.ai.r1'], bundle: ['lab.ai.p2', 'lab.ai.r2'], lang: ['lab.ai.p3', 'lab.ai.r3'] };
  const pair = promptMap[promptKey];
  if (!pair) return;

  clearAiTimers();
  aiBusy = true;
  aiLastPrompt = promptKey;
  aiPromptBtns.forEach((b) => b.setAttribute('aria-disabled', 'true'));

  aiHistory.push({ role: 'user', key: pair[0] });
  renderAiChat();

  if (calm.matches) {
    aiHistory.push({ role: 'bot', key: pair[1] });
    renderAiChat();
    renderAiTraceDone(promptKey);
    aiBusy = false;
    aiPromptBtns.forEach((b) => b.removeAttribute('aria-disabled'));
    return;
  }

  const typing = document.createElement('div');
  typing.className = 'chat-msg bot chat-typing';
  typing.setAttribute('aria-hidden', 'true');
  typing.innerHTML = '<i></i><i></i><i></i>';
  aiLog.append(typing);
  aiLog.scrollTop = aiLog.scrollHeight;

  resetAiTrace();
  if (aiState) aiState.textContent = t('lab.ai.running');

  const latencies = ['118ms', '204ms', '296ms', '380ms'];
  aiSteps.forEach((li, i) => {
    const startId = setTimeout(() => {
      li.dataset.state = 'running';
    }, i * 190);
    const doneId = setTimeout(() => {
      li.dataset.state = 'done';
      const detail = li.querySelector(`[data-step-detail="${i}"]`);
      const ms = li.querySelector(`[data-step-ms="${i}"]`);
      if (detail) detail.textContent = t(`lab.ai.d${i + 1}_${promptKey}`);
      if (ms) ms.textContent = latencies[i];
    }, i * 190 + 160);
    aiTimers.push(startId, doneId);
  });

  const finishId = setTimeout(() => {
    typing.remove();
    aiHistory.push({ role: 'bot', key: pair[1] });
    renderAiChat();
    if (aiState) {
      aiState.textContent = t('lab.ai.complete');
      aiState.setAttribute('data-active', 'true');
    }
    aiBusy = false;
    aiPromptBtns.forEach((b) => b.removeAttribute('aria-disabled'));
  }, 840);
  aiTimers.push(finishId);
};

aiPromptBtns.forEach((btn) => {
  btn.addEventListener('click', () => runAiPrompt(btn.dataset.aiPrompt));
});
$('[data-ai-reset]')?.addEventListener('click', initAiLab);

// Lab 3: Connected Growth Stack Simulator
const simLevers = $$('[data-sim-lever]');
const renderGrowthSim = () => {
  if (!simLevers.length) return;
  const active = new Set(simLevers.filter((c) => c.checked).map((c) => c.dataset.simLever));
  const count = active.size;

  const countEl = $('[data-sim-count]');
  if (countEl) countEl.textContent = `${count} / 5 ${t('lab.sim.activeSuffix')}`;

  const reachPct = (active.has('ads') ? 54 : 0) + (active.has('video') ? 32 : 0) + (active.has('web') ? 8 : 0);
  const capturePct = (active.has('web') ? 46 : 0) + (active.has('ai') ? 44 : 0) + (active.has('ads') ? 6 : 0);
  const trustPct = (active.has('reviews') ? 52 : 0) + (active.has('video') ? 26 : 0) + (active.has('web') ? 14 : 0);
  const cohesionPct = count === 0 ? 0 : Math.min(98, 22 + count * 15);

  const setBar = (name, pct, labelKey) => {
    $(`[data-sim-bar="${name}"]`)?.style.setProperty('--pct', `${pct}%`);
    const vEl = $(`[data-sim-v="${name}"]`);
    if (vEl) vEl.textContent = t(labelKey);
  };

  setBar('reach', reachPct, reachPct >= 80 ? 'lab.sim.lvlStrong' : reachPct >= 30 ? 'lab.sim.lvlSolid' : reachPct > 0 ? 'lab.sim.lvlFocused' : 'lab.sim.lvlIdle');
  setBar('capture', capturePct, active.has('ai') ? 'lab.sim.lvlInstant' : active.has('web') ? 'lab.sim.lvlStandard' : 'lab.sim.lvlIdle');
  setBar('trust', trustPct, trustPct >= 75 ? 'lab.sim.lvlCompound' : trustPct >= 35 ? 'lab.sim.lvlSolid' : trustPct > 0 ? 'lab.sim.lvlFocused' : 'lab.sim.lvlIdle');
  setBar('cohesion', cohesionPct, count >= 4 ? 'lab.sim.lvlEndToEnd' : count >= 1 ? 'lab.sim.lvlModular' : 'lab.sim.lvlIdle');

  const summaryEl = $('[data-sim-summary]');
  if (summaryEl) {
    const key = count >= 5 ? 'lab.sim.summaryFull' : count >= 3 ? 'lab.sim.summaryGrowth' : count >= 1 ? 'lab.sim.summaryFocus' : 'lab.sim.summaryEmpty';
    summaryEl.textContent = t(key);
  }

  const cta = $('[data-sim-cta]');
  if (cta) {
    const mapped = [];
    if (active.has('web')) mapped.push('Website');
    if (active.has('ads')) mapped.push('Ads');
    if (active.has('ai')) mapped.push('Automation & chatbot');
    if (active.has('video')) mapped.push('Video editing', 'Social media');
    if (active.has('reviews')) mapped.push('Google reviews');
    cta.dataset.services = mapped.join(',');
  }
};
simLevers.forEach((input) => input.addEventListener('change', renderGrowthSim));

const refreshInteractiveWidgets = () => {
  clearWebAnim();
  renderWebStatic();
  if (!aiHistory.length) {
    initAiLab();
  } else {
    renderAiChat();
    if (aiLastPrompt && !aiBusy) renderAiTraceDone(aiLastPrompt);
    else if (!aiBusy) resetAiTrace();
  }
  renderGrowthSim();
};

// Internationalization (EN / FR / AR + RTL)
const descMeta = $('meta[name="description"]');
const langButtons = $$('.lang-switch button[data-lang]');

// Wrap each word so CSS can animate them one after another
const splitWords = (el) => {
  el.replaceChildren(...el.textContent.split(' ').flatMap((text, i) => {
    const word = document.createElement('span');
    word.className = 'word';
    word.style.setProperty('--i', i);
    word.textContent = text;
    return i ? [' ', word] : [word];
  }));
};

const applyLanguage = (lang, persist = true) => {
  if (!TRANSLATIONS[lang]) lang = 'en';
  activeLang = lang;
  const isRtl = lang === 'ar';

  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.title = t('meta.title');
  if (descMeta) descMeta.setAttribute('content', t('meta.desc'));

  $$('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  $$('h2[data-i18n], .lead').forEach(splitWords);
  $$('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
  $$('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  $$('[data-i18n-alt]').forEach((el) => {
    el.setAttribute('alt', t(el.dataset.i18nAlt));
  });

  menuBtn.setAttribute('aria-label', nav.classList.contains('open') ? t('nav.menuClose') : t('nav.menuOpen'));
  langButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
  refreshInteractiveWidgets();

  if (persist) {
    try {
      localStorage.setItem('visora-lang', lang);
    } catch {
      // ignore storage errors in restricted contexts
    }
  }
};

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

const detectInitialLang = () => {
  const param = new URLSearchParams(location.search).get('lang');
  if (param && TRANSLATIONS[param]) return param;
  try {
    const saved = localStorage.getItem('visora-lang');
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
};
applyLanguage(detectInitialLang(), false);
playOnView();

// Contact pre-selection (single or multi-service) and mailto submission
const pillsWrap = $('.service-pills');
const flashServicePills = () => {
  if (!pillsWrap) return;
  pillsWrap.classList.remove('synced');
  void pillsWrap.offsetWidth;
  pillsWrap.classList.add('synced');
  setTimeout(() => pillsWrap.classList.remove('synced'), 1400);
};

$$('[data-service]').forEach((link) => link.addEventListener('click', () => {
  const box = $(`input[name="service"][value="${CSS.escape(link.dataset.service)}"]`);
  if (box) {
    box.checked = true;
    flashServicePills();
  }
}));

$$('[data-services]').forEach((link) => link.addEventListener('click', () => {
  const list = (link.dataset.services || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!list.length) return;
  $$('input[name="service"]').forEach((box) => {
    box.checked = list.includes(box.value);
  });
  flashServicePills();
  const statusEl = $('.status');
  if (statusEl) statusEl.textContent = t('form.prefilled');
}));

const form = $('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const selectedLabels = $$('input[name="service"]:checked').map((input) => {
    const lbl = $(`label[for="${CSS.escape(input.id)}"]`);
    return lbl ? lbl.textContent.trim() : input.value;
  });
  const services = selectedLabels.join(', ');
  const body = [
    data.get('message'),
    '',
    data.get('name'),
    data.get('email'),
    services && `${t('form.servicesPrefix')}: ${services}`,
  ].filter((line) => line !== false).join('\r\n');

  location.href = `mailto:hello@visora.agency?subject=${encodeURIComponent(`${t('form.subjectPrefix')} ${data.get('name')}`)}&body=${encodeURIComponent(body)}`;
  $('.status').textContent = t('form.sent');
});
