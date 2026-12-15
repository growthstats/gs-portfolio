/**
 * German UI strings.
 *
 * AI draft (Claude), not yet proofread. A native speaker at Growth Stats should review
 * every string before `de` is enabled in production; remove this note once that is done.
 */
import type { Dictionary } from './en'

const de = {
  common: {
    skipToContent: 'Zum Inhalt springen',
    loading: 'Wird geladen …',
    clickToCopy: 'Zum Kopieren klicken',
    toggleNavigation: 'Navigation ein- oder ausblenden',
    breadcrumbs: 'Brotkrümelnavigation',
    showMore: 'Mehr anzeigen',
    showLess: 'Weniger anzeigen',
    faq: 'Häufig gestellte Fragen',
    close: 'Schließen',
    shareOn: 'Auf {platform} teilen',
  },
  pagination: {
    prev: 'Zurück',
    next: 'Weiter',
    page: '{page} von {total}',
  },
  about: {
    badge: 'Über GrowthStats',
    imageAlt: 'Über GrowthStats',
    headingLine1: 'Eine Agentur mit klassischen',
    headingLine2: 'und revolutionären Fähigkeiten',
    missionTitle: 'Ihr Wachstum, unsere Mission',
    missionText:
      'Wir setzen auf messbaren Erfolg. Unser Team arbeitet partnerschaftlich mit Ihnen zusammen, um Chancen zu erschließen und nachhaltige Wirkung zu erzielen.',
    partnershipTitle: 'Erfolg durch Partnerschaft',
    partnershipText:
      'Ihr Wachstum hat für uns Priorität. Mit fundierter Beratung, Innovation und Teamarbeit helfen wir Ihnen, digitale Exzellenz zu erreichen.',
  },
  brandHero: {
    headingLine1: 'Das Wachstum,',
    headingLine2: 'das Ihre Marke',
    headingLine3: 'verdient',
    intro:
      'Growth Stats ist eine inhabergeführte Agentur für technisches SEO in Pune. Wir finden heraus, was Suchmaschinen und KI-Plattformen daran hindert, Ihre Website zu erreichen und zu verstehen, und machen daraus einen priorisierten Plan, den Ihre Entwickler umsetzen können. Sie arbeiten direkt mit dem Gründer zusammen, vom ersten Audit bis zur abschließenden Prüfung.',
    cta: 'Kontakt aufnehmen',
    services: {
      technicalSeo: 'Technisches SEO',
      internationalSeo: 'Internationales SEO',
      aiOptimization: 'KI-Optimierung',
      seoMigration: 'SEO-Migration',
      coreWebVitals: 'Core Web Vitals',
      globalVisibility: 'Globale Sichtbarkeit',
      aiVisibility: 'KI-Sichtbarkeit',
      preMigrationAudit: 'Pre-Migration-Audit',
    },
  },
  joinUs: {
    badge: 'Jetzt starten',
    headingLine1: 'Jedes Projekt, das wir übernehmen,',
    headingLine2: 'ist eine einzigartige Chance.',
    text: 'Bereit für den nächsten Schritt? Starten Sie jetzt mit uns und verwandeln Sie Ihre Vision mit kompetenter Unterstützung in Wirklichkeit.',
    cta: 'Termin vereinbaren',
  },
  letsTalk: {
    heading: 'Sprechen wir',
  },
  process: {
    label: 'Unser Prozess',
    steps: {
      audit: {
        title: 'Audit',
        points: [
          'Crawling und Indexierung prüfen',
          'Ladezeit und Seitenstruktur bewerten',
          'Lücken bei Inhalten und Schema erkennen',
        ],
      },
      optimize: {
        title: 'Optimierung',
        points: [
          'Wirkungsvolle Maßnahmen priorisieren',
          'Technische Grundlagen stärken',
          'Schema und inhaltliche Klarheit verbessern',
        ],
      },
      measure: {
        title: 'Messung',
        points: [
          'Rankings und organischen Traffic verfolgen',
          'KI-Erwähnungen und -Zitate beobachten',
          'Prioritäten datenbasiert anpassen',
        ],
      },
    },
  },
  contact: {
    formHeading: 'Kontakt aufnehmen',
    infoHeading: 'Kontakt',
    mapTitle: 'Google Maps',
    location: 'Standort',
    addressLine1: '1. Etage,',
    addressLine2: 'Citadel Commercial Complex,',
    addressLine3: 'Pune, Maharashtra 411001, Indien',
    generalInquiries: 'Allgemeine Anfragen',
    social: 'Social Media',
  },
  contactForm: {
    labels: {
      name: 'Name',
      phone: 'Telefonnummer',
      email: 'E-Mail',
      website: 'Website',
      optional: '(optional)',
      message: 'Nachricht',
    },
    placeholders: {
      name: 'Ihr Name',
      phone: '+49 XXX XXXXXXX',
      email: 'beispiel@gmail.com',
      website: 'ihrefirma.de',
    },
    submit: 'Absenden',
    submitting: 'Wird gesendet …',
    success: 'Vielen Dank! Ihre Nachricht wurde gesendet.',
    error: 'Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.',
    errors: {
      nameRequired: 'Bitte geben Sie Ihren Namen ein',
      phoneRequired: 'Bitte geben Sie Ihre Telefonnummer ein',
      emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
      websiteInvalid: 'Bitte geben Sie eine gültige Website ein',
      messageRequired: 'Bitte geben Sie eine Nachricht ein',
      tooLong: 'Maximal {max} Zeichen',
    },
  },
  blog: {
    readTime: {
      one: 'Lesezeit: {count} Minute',
      other: 'Lesezeit: {count} Minuten',
    },
    featured: 'Empfohlen',
    allCategories: 'Alle',
    filterByCategory: 'Nach Kategorie filtern',
    categories: 'Blog-Kategorien',
    noPosts: 'Keine Beiträge gefunden.',
  },
  search: {
    placeholder: {
      all: 'Suchen',
      pages: 'Seiten durchsuchen',
      blogPosts: 'Blogbeiträge durchsuchen',
    },
    searching: 'Suche läuft …',
    resultsFor: {
      one: '{count} Ergebnis für',
      other: '{count} Ergebnisse für',
    },
    typeBlog: 'Blog',
    typePage: 'Seite',
    google: 'Auf Google suchen',
  },
  imageGallery: {
    label: 'Bildergalerie',
  },
  testimonial: {
    source: 'Quelle',
    sourceLabel: 'Quelle des Testimonials',
    sourceLabelBy: 'Quelle des Testimonials von {name}',
    authorAlt: 'Autor',
  },
  pricing: {
    free: 'Kostenlos',
  },
  services: {
    featuresHeading: 'Unsere Leistungsmerkmale',
    featureAlt: 'Leistungsmerkmal',
    imageAlt: 'Bild zur Leistung',
  },
  languageSwitcher: {
    label: 'Sprache',
  },
  richtext: {
    tableOfContents: 'Inhaltsverzeichnis',
    imageSource: 'Quelle',
  },
  draftMode: {
    label: 'Entwurfsmodus',
    globalModules: 'Globale Module',
    disable: 'Entwurfsmodus beenden',
  },
  fallbackNotice: {
    message: 'Diese Seite ist noch nicht auf Deutsch verfügbar. Sie sehen die englische Version.',
    dismiss: 'Hinweis schließen',
  },
} satisfies Dictionary

export default de
