export type LegalPageContent = {
  slug: string;
  title: string;
  lastUpdated: string;
  intro: string;
  body: { heading: string; paragraphs: string[] }[];
};

// DRAFT TEMPLATES — these are standard, generic clauses provided as a
// starting point. Because this is a law firm's own website, please have
// the firm review and approve the final wording before treating these as
// live/binding pages. Update `lastUpdated` whenever the text changes.
export const legalPages: Record<string, LegalPageContent> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    lastUpdated: "2026-07-16",
    intro:
      "This Privacy Policy explains how Indo Legal Services (\"we\", \"us\", \"the firm\") collects, uses, and protects information collected through this website.",
    body: [
      {
        heading: "Information We Collect",
        paragraphs: [
          "We collect information you provide directly to us, such as your name, email address, phone number, and message content when you submit an enquiry through our Contact page or apply for a role through our Careers page.",
          "We may also collect limited technical information automatically, such as browser type and pages visited, to help us understand how the website is used and to improve it.",
        ],
      },
      {
        heading: "How We Use Your Information",
        paragraphs: [
          "We use the information you provide to respond to your enquiry, evaluate a job application, or otherwise communicate with you about the matter you've raised.",
          "We do not sell or rent personal information to third parties.",
        ],
      },
      {
        heading: "Data Retention & Security",
        paragraphs: [
          "We retain enquiry and application information only for as long as reasonably necessary for the purpose it was collected, or as required by law.",
          "We take reasonable technical and organisational measures to protect information submitted through this website, but no method of transmission over the internet is completely secure.",
        ],
      },
      {
        heading: "Contact Us",
        paragraphs: [
          "If you have questions about this Privacy Policy or how your information is handled, please contact us using the details on our Contact page.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    lastUpdated: "2026-07-16",
    intro:
      "These Terms & Conditions govern your use of this website. By accessing this website, you agree to these terms.",
    body: [
      {
        heading: "Use of This Website",
        paragraphs: [
          "This website is provided for general informational purposes about Indo Legal Services and its practice. You may not use this website for any unlawful purpose or in a way that could damage, disable, or impair it.",
        ],
      },
      {
        heading: "Intellectual Property",
        paragraphs: [
          "All content on this website, including text, graphics, and logos, is the property of Indo Legal Services unless otherwise stated, and may not be reproduced without prior written permission.",
        ],
      },
      {
        heading: "No Reliance on Website Content",
        paragraphs: [
          "Content on this website is provided for general information only and does not constitute legal advice. See our Disclaimer for more detail.",
        ],
      },
      {
        heading: "Changes to These Terms",
        paragraphs: [
          "We may update these Terms & Conditions from time to time. Continued use of the website after changes are posted constitutes acceptance of the updated terms.",
        ],
      },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Disclaimer",
    lastUpdated: "2026-07-16",
    intro:
      "The Bar Council of India does not permit advocates to solicit work or advertise. By accessing this website, you acknowledge and confirm the following.",
    body: [
      {
        heading: "No Advertisement or Solicitation",
        paragraphs: [
          "This website is meant only for providing general information about Indo Legal Services and is not intended as advertising or solicitation of work in any form.",
          "You have visited this website and sought information from it on your own accord, and there has been no solicitation, invitation, or inducement by the firm or its members.",
        ],
      },
      {
        heading: "No Attorney-Client Relationship",
        paragraphs: [
          "Nothing on this website constitutes legal advice, and no attorney-client relationship is created by accessing or using this website, or by sending an enquiry through it.",
          "Prior results described anywhere on this website (if any) do not guarantee a similar outcome in any future matter.",
        ],
      },
      {
        heading: "Accuracy of Information",
        paragraphs: [
          "While we try to keep information on this website accurate and current, Indo Legal Services makes no representation or warranty about the completeness or accuracy of any content, and is not liable for any consequence of any action taken in reliance on it.",
          "Anyone seeking legal advice or assistance should seek independent legal counsel specific to their situation.",
        ],
      },
    ],
  },
};
