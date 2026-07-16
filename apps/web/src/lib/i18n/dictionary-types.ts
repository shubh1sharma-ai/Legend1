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
};
