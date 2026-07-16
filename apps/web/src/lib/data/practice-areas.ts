export type PracticeCategory = "Corporate & Transactional" | "Disputes & Regulatory";

export type PracticeArea = {
  slug: string;
  name: string;
  category: PracticeCategory;
  summary: string;
  overview: string[];
  capabilities: string[];
  forums?: string[];
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "mergers-and-acquisitions",
    name: "Mergers & Acquisitions",
    category: "Corporate & Transactional",
    summary:
      "Structuring, negotiating, and closing acquisitions, mergers, joint ventures, and divestitures for Indian and cross-border clients.",
    overview: [
      "We advise strategic and financial acquirers, target companies, and founders through the full lifecycle of a transaction — from initial structuring and due diligence through definitive documentation, regulatory approvals, and closing.",
      "Our approach is transaction-first: we build deal teams around the commercial timeline, coordinate directly with financial and tax advisors, and keep clients informed at each decision point rather than only at milestones.",
    ],
    capabilities: [
      "Share and asset acquisitions, mergers, and demergers",
      "Joint ventures and strategic alliances",
      "Legal and regulatory due diligence",
      "Shareholder, share subscription, and share purchase agreements",
      "Cross-border transaction structuring",
    ],
    forums: ["National Company Law Tribunal (NCLT)"],
  },
  {
    slug: "private-equity-and-venture-capital",
    name: "Private Equity & Venture Capital",
    category: "Corporate & Transactional",
    summary:
      "Representing funds, founders, and portfolio companies through investment rounds, governance, and exits.",
    overview: [
      "We act for both sides of the investment table — funds deploying capital into Indian companies, and founders and portfolio companies receiving it — which gives our advice a practical, deal-tested edge.",
      "Work spans early-stage venture rounds through growth and buyout-stage private equity, including the governance and reporting obligations that follow a closing.",
    ],
    capabilities: [
      "Term sheets, shareholders' agreements, and investment documentation",
      "Cap table structuring and ESOP design",
      "Regulatory and FEMA compliance for foreign investment",
      "Board governance and investor rights",
      "Exit structuring, including secondary sales and buybacks",
    ],
  },
  {
    slug: "banking-and-finance",
    name: "Banking & Finance",
    category: "Corporate & Transactional",
    summary:
      "Advising lenders and borrowers on financing arrangements, security structures, and project finance.",
    overview: [
      "We advise banks, non-banking financial companies, and corporate borrowers on the documentation and security architecture behind lending transactions, including structured and project finance.",
    ],
    capabilities: [
      "Loan and facility documentation",
      "Security creation, perfection, and enforcement",
      "Project and infrastructure finance",
      "Restructuring of financing arrangements",
    ],
  },
  {
    slug: "capital-markets",
    name: "Capital Markets",
    category: "Corporate & Transactional",
    summary:
      "Counsel on public and private capital raises, listing obligations, and securities regulation.",
    overview: [
      "We advise issuers, promoters, and investors on capital markets transactions and on the continuing disclosure and governance obligations that come with being a listed company in India.",
    ],
    capabilities: [
      "Equity and debt capital raises",
      "SEBI regulatory advisory and listing compliance",
      "Preferential allotments and private placements",
      "Corporate governance for listed entities",
    ],
  },
  {
    slug: "competition-law-and-antitrust",
    name: "Competition Law & Antitrust",
    category: "Corporate & Transactional",
    summary:
      "Merger control filings, conduct assessments, and representation before the Competition Commission of India.",
    overview: [
      "We assess competition risk early in a transaction's life cycle and represent clients in merger control filings and conduct-related proceedings before the Competition Commission of India.",
    ],
    capabilities: [
      "Combination (merger control) notifications",
      "Abuse of dominance and anti-competitive agreement matters",
      "Competition compliance programs",
    ],
    forums: ["Competition Commission of India (CCI)"],
  },
  {
    slug: "intellectual-property",
    name: "Intellectual Property",
    category: "Corporate & Transactional",
    summary:
      "Protecting, licensing, and enforcing patents, trademarks, copyright, and trade secrets.",
    overview: [
      "We help clients build and defend an IP portfolio — from registration strategy and licensing to enforcement against infringement — and support IP due diligence in transactions.",
    ],
    capabilities: [
      "Trademark, copyright, and patent portfolio strategy",
      "IP licensing and technology transfer agreements",
      "Infringement enforcement and dispute resolution",
      "IP due diligence for transactions",
    ],
  },
  {
    slug: "data-privacy-and-technology",
    name: "Data Privacy & Technology",
    category: "Corporate & Transactional",
    summary:
      "Advising on data protection compliance, cybersecurity obligations, and technology contracting, including matters arising from cybercrime.",
    overview: [
      "As data protection regulation in India matures, we help clients build compliant data governance frameworks and advise on the contractual and regulatory issues raised by digital products and platforms.",
      "This practice also covers advisory and representation in matters arising from cybercrime, including fraud and unauthorised access.",
    ],
    capabilities: [
      "Data protection and privacy compliance frameworks",
      "Technology, SaaS, and data processing agreements",
      "Cybersecurity incident advisory",
      "Cybercrime-related advisory and representation",
    ],
  },
  {
    slug: "employment-and-labour",
    name: "Employment & Labour",
    category: "Corporate & Transactional",
    summary:
      "Employment structuring, policy design, and dispute resolution for employers.",
    overview: [
      "We advise employers on the full employment lifecycle — from onboarding documentation and policy design to the termination and dispute scenarios that carry the most regulatory risk.",
    ],
    capabilities: [
      "Employment contracts and workplace policies",
      "Employee benefits and compliance advisory",
      "Termination, severance, and restructuring",
      "Service matter disputes",
    ],
  },
  {
    slug: "commercial-litigation",
    name: "Commercial Litigation",
    category: "Disputes & Regulatory",
    summary:
      "Representing corporates, promoters, and financial institutions in commercial disputes before India's courts and tribunals.",
    overview: [
      "Our litigation practice covers contractual, shareholder, and regulatory disputes, with a focus on the commercial courts, company law forums, and appellate courts where such matters are heard.",
    ],
    capabilities: [
      "Contractual and commercial disputes",
      "Shareholder and boardroom disputes (oppression & mismanagement)",
      "Debt recovery proceedings",
      "Constitutional and regulatory challenges",
    ],
    forums: [
      "Supreme Court of India",
      "High Courts",
      "Commercial Courts & Commercial Appellate Divisions",
      "Debt Recovery Tribunal / Appellate Tribunal (DRT/DRAT)",
    ],
  },
  {
    slug: "arbitration-and-mediation",
    name: "Arbitration & Mediation",
    category: "Disputes & Regulatory",
    summary:
      "Domestic and institutional arbitration, mediation, and conciliation for commercial disputes.",
    overview: [
      "We represent parties in arbitral proceedings and mediation, and advise on the drafting of dispute resolution clauses that anticipate how a disagreement is most likely to unfold.",
    ],
    capabilities: [
      "Ad hoc and institutional arbitration",
      "Mediation and conciliation",
      "Enforcement and challenge of arbitral awards",
      "Dispute resolution clause drafting",
    ],
  },
  {
    slug: "insolvency-and-restructuring",
    name: "Insolvency & Restructuring",
    category: "Disputes & Regulatory",
    summary:
      "Advising creditors, resolution applicants, and corporate debtors under the Insolvency and Bankruptcy Code.",
    overview: [
      "We advise financial and operational creditors, resolution applicants, and corporate debtors through insolvency proceedings and out-of-court restructurings, before the National Company Law Tribunal and its appellate forum.",
    ],
    capabilities: [
      "Corporate insolvency resolution process (CIRP)",
      "Representation of creditors and resolution applicants",
      "Liquidation proceedings",
      "Out-of-court debt restructuring",
    ],
    forums: [
      "National Company Law Tribunal (NCLT)",
      "National Company Law Appellate Tribunal (NCLAT)",
    ],
  },
  {
    slug: "white-collar-crime-and-regulatory-enforcement",
    name: "White-Collar Crime & Regulatory Enforcement",
    category: "Disputes & Regulatory",
    summary:
      "Defending individuals and companies in economic offence, money-laundering, and regulatory enforcement matters.",
    overview: [
      "We represent clients under investigation or prosecution in economic offence matters, including proceedings under the Prevention of Money Laundering Act and benami transaction law, from the investigation stage through trial.",
    ],
    capabilities: [
      "Prevention of Money Laundering Act (PMLA) matters",
      "Benami transaction proceedings",
      "Regulatory investigations and enforcement actions",
      "White-collar and economic offence defence",
    ],
  },
];

export const practiceCategories: PracticeCategory[] = [
  "Corporate & Transactional",
  "Disputes & Regulatory",
];

export function getPracticeArea(slug: string) {
  return practiceAreas.find((area) => area.slug === slug);
}
