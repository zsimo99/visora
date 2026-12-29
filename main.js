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
    'nav.work': 'Work',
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
    'hero.secondary': 'Explore our work',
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
    'work.tag': 'Selected Work',
    'work.title': 'Projects designed for clarity and impact',
    'work.prev': 'Previous project',
    'work.next': 'Next project',
    'work.sliderAria': 'Featured showcase projects',
    'work.dotsAria': 'Choose a project',
    'work.nexora.alt': 'Nexora dark SaaS landing page displaying an AI workflow orchestrator and pipeline efficiency chart',
    'work.nexora.cat': 'AI Automation SaaS',
    'work.nexora.desc': 'Interactive product flagship letting technical buyers inspect a live automation workflow before reading a single paragraph.',
    'work.velora.alt': 'Velora interior design studio website showcasing a limestone living room with an arched lakeside window',
    'work.velora.cat': 'Architectural Interiors',
    'work.velora.desc': 'Editorial studio presence pairing full-bleed architectural photography with restrained typography so the spaces speak first.',
    'work.eventhive.alt': 'EventHive website featuring dramatic light shafts across a brutalist concrete hall above live event listings',
    'work.eventhive.cat': 'Cultural & Live Events',
    'work.eventhive.desc': 'High-contrast ticketing experience surfacing the next three dates directly on the opening screen for frictionless booking.',
    'work.kestrel.alt': 'Kestrel treasury software interface displaying net cashflow, runway metrics, and settlement activity',
    'work.kestrel.cat': 'Corporate Treasury',
    'work.kestrel.desc': 'Executive finance application uniting cashflow visibility, runway forecasts, and payment approvals on one calm screen.',
    'work.note': 'Concept and showcase builds created to demonstrate our design and engineering standards.',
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
    'form.sent': 'Your email app should now be open, ready to send. If nothing opened, write to hello@visora.agency.',
    'form.subjectPrefix': 'Project inquiry from',
    'form.servicesPrefix': 'Services',
    'footer.desc': 'IT solutions, digital products, and performance growth engineered under one senior team.',
    'footer.navAria': 'Site sections',
    'footer.navHead': 'Navigation',
    'footer.work': 'Selected Work',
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
    'nav.work': 'Réalisations',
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
    'hero.secondary': 'Voir nos réalisations',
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
    'work.tag': 'Réalisations',
    'work.title': 'Des projets pensés pour la clarté et l’impact',
    'work.prev': 'Projet précédent',
    'work.next': 'Projet suivant',
    'work.sliderAria': 'Sélection de projets',
    'work.dotsAria': 'Choisir un projet',
    'work.nexora.alt': 'Page d’accueil Nexora présentant un orchestrateur de workflows IA et un graphique de performance',
    'work.nexora.cat': 'SaaS Automatisation IA',
    'work.nexora.desc': 'Vitrine produit interactive permettant aux décideurs techniques d’observer un workflow en action avant même de lire un paragraphe.',
    'work.velora.alt': 'Site du studio Velora mettant en avant un salon en pierre avec fenêtre cintrée sur un lac',
    'work.velora.cat': 'Architecture intérieure',
    'work.velora.desc': 'Présence digitale éditoriale mêlant photographie architecturale plein cadre et typographie sobre pour laisser l’espace convaincre.',
    'work.eventhive.alt': 'Site EventHive présentant des faisceaux lumineux dans un hall en béton au-dessus des prochains événements',
    'work.eventhive.cat': 'Événements & Culture',
    'work.eventhive.desc': 'Plateforme de billetterie à fort contraste affichant les trois prochaines dates dès l’écran d’accueil pour une réservation immédiate.',
    'work.kestrel.alt': 'Interface financière Kestrel présentant la trésorerie nette, l’horizon financier et les mouvements récents',
    'work.kestrel.cat': 'Trésorerie d’entreprise',
    'work.kestrel.desc': 'Application financière réunissant suivi de trésorerie, prévisions et validations de paiements sur un écran clair et apaisé.',
    'work.note': 'Projets concepts et démonstrateurs réalisés pour illustrer notre niveau d’exigence en design et ingénierie.',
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
    'form.sent': 'Votre messagerie devrait être ouverte, prête à l’envoi. Sinon, écrivez directement à hello@visora.agency.',
    'form.subjectPrefix': 'Demande de projet de',
    'form.servicesPrefix': 'Services',
    'footer.desc': 'Solutions IT, produits digitaux et croissance mesurable pilotés par une seule équipe senior.',
    'footer.navAria': 'Sections du site',
    'footer.navHead': 'Navigation',
    'footer.work': 'Réalisations',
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
    'nav.work': 'الأعمال',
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
    'hero.secondary': 'استعرض أعمالنا',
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
    'work.tag': 'أعمال مختارة',
    'work.title': 'مشاريع صُمّمت للوضوح والأثر الملموس',
    'work.prev': 'المشروع السابق',
    'work.next': 'المشروع التالي',
    'work.sliderAria': 'مشاريع مختارة',
    'work.dotsAria': 'اختر مشروعاً',
    'work.nexora.alt': 'واجهة منصة Nexora للأتمتة بالذكاء الاصطناعي تعرض مخطط سير العمل ومؤشر الكفاءة',
    'work.nexora.cat': 'منصة أتمتة ذكية SaaS',
    'work.nexora.desc': 'واجهة منتج تفاعلية تتيح للعملاء التقنيين معاينة سير عمل مؤتمت مباشرة قبل قراءة أي فقرة نصية.',
    'work.velora.alt': 'موقع استوديو Velora للتصميم الداخلي يعرض غرفة معيشة حجرية بنافذة مقوسة مطلة على بحيرة',
    'work.velora.cat': 'تصميم معماري وداخلي',
    'work.velora.desc': 'حضور رقمي تحريري يجمع بين التصوير المعماري الكامل والطباعة الهادئة لتتحدث المساحات عن جودة الاستوديو.',
    'work.eventhive.alt': 'موقع EventHive يعرض إضاءة معمارية في قاعة خرسانية فوق قائمة الفعاليات القادمة',
    'work.eventhive.cat': 'فعاليات وعروض ثقافية',
    'work.eventhive.desc': 'تجربة حجز واضحة تُظهر المواعيد الثلاثة القادمة مباشرة في الشاشة الأولى لتسهيل الحجز الفوري.',
    'work.kestrel.alt': 'تطبيق Kestrel لإدارة الخزينة المالية يعرض التدفق النقدي والعمليات الحديثة',
    'work.kestrel.cat': 'إدارة الخزينة للشركات',
    'work.kestrel.desc': 'تطبيق مالي تنفيذي يوحّد رؤية التدفقات النقدية وتوقعات السيولة والموافقات ضمن شاشة هادئة واحدة.',
    'work.note': 'مشاريع نموذجية واستعراضية صُمّمت لإبراز معاييرنا في التصميم والهندسة.',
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
    'form.sent': 'من المفترض أن تطبيق البريد مفتوح الآن وجاهز للإرسال. إذا لم يُفتح، راسلنا على hello@visora.agency.',
    'form.subjectPrefix': 'استفسار مشروع من',
    'form.servicesPrefix': 'الخدمات',
    'footer.desc': 'حلول تقنية ومنتجات رقمية ونمو قابل للقياس بإشراف فريق واحد متكامل.',
    'footer.navAria': 'أقسام الموقع',
    'footer.navHead': 'التنقل',
    'footer.work': 'أعمال مختارة',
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

// Projects slider: native scroll-snap synced with pagination controls
const slider = $('.slider');
const slides = $$('.slide');
let current = 1;
const goTo = (i, behavior) => {
  const s = slides[Math.max(0, Math.min(i, slides.length - 1))];
  slider.scrollTo({ left: s.offsetLeft - (slider.clientWidth - s.offsetWidth) / 2, behavior });
};
const glide = (i) => goTo(i, calm.matches ? 'instant' : 'smooth');

const dotsWrap = $('.dots');
const dots = slides.map((slide, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', slide.querySelector('h3').textContent);
  dot.addEventListener('click', () => glide(i));
  slide.addEventListener('click', () => {
    if (i !== current) glide(i);
  });
  dotsWrap.append(dot);
  return dot;
});

const centred = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const i = slides.indexOf(target);
    target.classList.toggle('active', isIntersecting);
    setCurrent(dots[i], isIntersecting);
    if (isIntersecting) current = i;
  }
}, { root: slider, rootMargin: '0px -50%' });
goTo(current, 'instant');
slides.forEach((s) => centred.observe(s));

$$('.arrows button').forEach((b) => {
  b.addEventListener('click', () => glide((current + Number(b.dataset.dir) + slides.length) % slides.length));
});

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

// Contact pre-selection and mailto submission
$$('[data-service]').forEach((link) => link.addEventListener('click', () => {
  const box = $(`input[name="service"][value="${CSS.escape(link.dataset.service)}"]`);
  if (box) box.checked = true;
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
