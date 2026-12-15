/**
 * English UI strings, the source of truth for every other dictionary (ADR 0003).
 * Values are plain strings so the dictionary can cross the server/client boundary;
 * `{name}` placeholders are filled by `format()`, and `{ one, other }` pairs by `plural()`.
 */
const en = {
  common: {
    skipToContent: 'Skip to content',
    loading: 'Loading...',
    clickToCopy: 'Click to copy',
    toggleNavigation: 'Toggle navigation',
    breadcrumbs: 'Breadcrumb',
    showMore: 'Show more',
    showLess: 'Show less',
    faq: 'Frequently Asked Questions',
    close: 'Close',
    shareOn: 'Share on {platform}',
  },
  pagination: {
    prev: 'Prev',
    next: 'Next',
    page: '{page} of {total}',
  },
  about: {
    badge: 'About GrowthStats',
    imageAlt: 'About GrowthStats',
    headingLine1: 'An Agency With Classic',
    headingLine2: 'Revolutionary Skills',
    missionTitle: 'Your Growth, Our Mission',
    missionText:
      'We focus on driving measurable success. Our team partners with you to unlock opportunities and achieve lasting impact.',
    partnershipTitle: 'Success Through Partnership',
    partnershipText:
      'Our priority is your growth. By combining guidance, innovation, and teamwork, we help you achieve digital excellence.',
  },
  brandHero: {
    headingLine1: 'Get the Growth',
    headingLine2: 'Your Brand',
    headingLine3: 'Deserves',
    intro:
      "Growth Stats is a founder-led technical SEO agency in Pune. We find what's stopping search engines and AI platforms from reaching and understanding your website, then turn it into a prioritised plan your developers can act on. You work directly with the founder, from the first audit to the final check.",
    cta: 'Get In Touch',
    services: {
      technicalSeo: 'Technical SEO',
      internationalSeo: 'International SEO',
      aiOptimization: 'AI Optimization',
      seoMigration: 'SEO Migration',
      coreWebVitals: 'Core Web Vitals',
      globalVisibility: 'Global Visibility',
      aiVisibility: 'AI Visibility',
      preMigrationAudit: 'Pre-Migration Audit',
    },
  },
  joinUs: {
    badge: 'Join Us Now',
    headingLine1: 'Each Project we Undertake',
    headingLine2: 'is a Unique Opportunity.',
    text: 'Ready to take the next step? Join us now and start transforming your vision into reality with expert support.',
    cta: 'Book an Appointment',
  },
  letsTalk: {
    heading: `Let's Talk`,
  },
  process: {
    label: 'Our process',
    steps: {
      audit: {
        title: 'Audit',
        points: [
          'Check crawling and indexing',
          'Assess speed and site structure',
          'Identify content and schema gaps',
        ],
      },
      optimize: {
        title: 'Optimize',
        points: [
          'Prioritize high-impact fixes',
          'Strengthen technical foundations',
          'Improve schema and content clarity',
        ],
      },
      measure: {
        title: 'Measure',
        points: [
          'Track rankings and organic traffic',
          'Monitor AI mentions and citations',
          'Refine priorities using data',
        ],
      },
    },
  },
  contact: {
    formHeading: 'Get in Touch',
    infoHeading: 'Contact Us',
    mapTitle: 'Google Map',
    location: 'Location',
    addressLine1: '1st Floor,',
    addressLine2: 'Citadel Commercial Complex,',
    addressLine3: 'Pune, Maharashtra 411001',
    generalInquiries: 'General Inquiries',
    social: 'Social',
  },
  contactForm: {
    labels: {
      name: 'Name',
      phone: 'Phone Number',
      email: 'Email',
      website: 'Website',
      optional: '(optional)',
      message: 'Message',
    },
    placeholders: {
      name: 'Enter Your name',
      phone: '+91 XXXX XXXXX',
      email: 'example@gmail.com',
      website: 'yourcompany.com',
    },
    submit: 'Submit',
    submitting: 'Submitting…',
    success: 'Form submitted successfully!',
    error: 'Error submitting the form. Please try again.',
    errors: {
      nameRequired: 'Name is required',
      phoneRequired: 'Phone number is required',
      emailInvalid: 'Enter a valid email',
      websiteInvalid: 'Enter a valid website',
      messageRequired: 'Message is required',
      tooLong: 'Must be at most {max} characters',
    },
  },
  blog: {
    readTime: {
      one: 'Read time: {count} minute',
      other: 'Read time: {count} minutes',
    },
    featured: 'Featured',
    allCategories: 'All',
    filterByCategory: 'Filter by category',
    categories: 'Blog categories',
    noPosts: 'No posts found...',
  },
  search: {
    placeholder: {
      all: 'Search',
      pages: 'Search pages',
      blogPosts: 'Search blog posts',
    },
    searching: 'Searching...',
    resultsFor: {
      one: '{count} result found for',
      other: '{count} results found for',
    },
    typeBlog: 'Blog',
    typePage: 'Page',
    google: 'Search on Google',
  },
  imageGallery: {
    label: 'Image gallery',
  },
  testimonial: {
    source: 'Source',
    sourceLabel: 'Source of testimonial',
    sourceLabelBy: 'Source of testimonial by {name}',
    authorAlt: 'Author',
  },
  pricing: {
    free: 'Free',
  },
  services: {
    featuresHeading: 'Our Features',
    featureAlt: 'feature',
    imageAlt: 'Service image',
  },
  languageSwitcher: {
    label: 'Language',
  },
  richtext: {
    tableOfContents: 'Table of Contents',
    imageSource: 'Source',
  },
  draftMode: {
    label: 'Draft Mode',
    globalModules: 'Global modules',
    disable: 'Disable Draft Mode',
  },
  fallbackNotice: {
    // Never shown in English, the fallback language; kept for the `Dictionary` shape.
    message: `This page hasn't been translated yet, so it's shown in English.`,
    dismiss: 'Dismiss',
  },
}

export type Dictionary = typeof en

export default en
