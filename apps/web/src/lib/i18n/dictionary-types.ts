export type Dictionary = {
  meta: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  nav: {
    about: string;
    practiceAreas: string;
    people: string;
    insights: string;
    careers: string;
    contact: string;
    notableMatters: string;
    clients: string;
    testimonials: string;
    gallery: string;
    privacy: string;
    terms: string;
    disclaimer: string;
  };
  navMenu: {
    about: string;
    people: string;
    clients: string;
    testimonials: string;
    notableMatters: string;
    gallery: string;
    insights: string;
    careers: string;
  };
  common: {
    getInTouch: string;
    contactUs: string;
    viewAllPracticeAreas: string;
    viewAllPeople: string;
    viewAllInsights: string;
    moreAboutFirm: string;
    applyNow: string;
    sendEnquiry: string;
    office: string;
    officeHours: string;
    language: string;
    english: string;
    hindi: string;
    copyright: string;
    disclaimerBlurb: string;
    readDisclaimer: string;
    menu: string;
    close: string;
    /** Template — `{founded}` is substituted with the year from site settings. */
    established: string;
    firm: string;
    colophonLead: string;
    browsePracticeAreas: string;
    readMore: string;
    viewProfile: string;
    learnMore: string;
    /** Template — `{section}` is substituted with the section name. */
    backTo: string;
    nothingYet: string;
  };
  home: {
    eyebrow: string;
    heroTagline: string;
    heroExtra: string;
    practiceEyebrow: string;
    practiceTitle: string;
    practiceDescription: string;
    howWeWorkEyebrow: string;
    howWeWorkTitle: string;
    howWeWorkDescription: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    peopleEyebrow: string;
    peopleTitle: string;
    insightsEyebrow: string;
    insightsTitle: string;
    ctaTitle: string;
    ctaBody: string;
    trustedBy: string;
    processEyebrow: string;
    processTitle: string;
    fallbackDiff: Array<{ title: string; body: string }>;
  };
  about: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    valuesEyebrow: string;
    valuesTitle: string;
    values: Array<{ title: string; body: string }>;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    exploreTitle: string;
    explore: Array<{ href: string; label: string; body: string }>;
  };
  contact: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    officeTitle: string;
    enquiryTitle: string;
    enquiryLead: string;
    name: string;
    email: string;
    practiceArea: string;
    message: string;
    selectPractice: string;
    sentHint: string;
  };
  practiceAreas: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    corporate: string;
    disputes: string;
    capabilities: string;
    forums: string;
    discussMatter: string;
    areas: Record<
      string,
      {
        name: string;
        summary: string;
        overview?: string[];
        capabilities?: string[];
      }
    >;
  };
  people: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    groups: Record<string, string>;
    credentials: string;
    contact: string;
    empty: string;
  };
  insights: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    more: string;
    empty: string;
    /** Template — `{count}`. */
    articleCount: string;
  };
  gallery: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    empty: string;
    slotLabel: string;
  };
  clients: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    sectorsTitle: string;
    empty: string;
  };
  testimonials: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    empty: string;
  };
  careers: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    openingsTitle: string;
    empty: string;
    applyLead: string;
    type: string;
    location: string;
  };
  notableMatters: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    headline: string;
    lead: string;
    outcome: string;
    confidential: string;
    empty: string;
    practiceArea: string;
    /** Standing notice while the matter list is still placeholder data. */
    pendingReview: string;
  };
};
