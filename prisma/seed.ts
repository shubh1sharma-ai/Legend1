import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });

import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import { PrismaClient } from "../src/generated/prisma/client";
import { hashPassword } from "../src/lib/password";
import ws from "ws";

// One-time (idempotent) seed: mirrors the content that used to live in
// src/lib/data/people.ts and src/lib/data/insights.ts, so switching those
// pages over to Prisma causes zero content regression, plus creates the
// first SUPER_ADMIN account so someone can actually log into /admin.
//
// Run with: npm run db:seed  (requires DATABASE_URL in .env.local)
// Uses Neon's WebSocket driver (port 443) so it works when TCP :5432 is blocked.

neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL ?? process.env.DIRECT_URL;
if (!connectionString) {
  throw new Error("Set DATABASE_URL/DIRECT_URL in .env.local before seeding.");
}

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString }),
});

const people = [
  {
    slug: "ashutosh-gupta",
    name: "Ashutosh Gupta",
    title: "Founder & Managing Partner",
    group: "LEADERSHIP" as const,
    bio: [
      "Ashutosh founded Indo Legal Services and leads the firm's corporate advisory and litigation practices. He appears regularly before the Supreme Court of India, the High Courts, and the National Company Law Tribunal and its Appellate Tribunal.",
      "Before founding ILS, Ashutosh practised with the Chambers of Ashok Chabbra, Corporate Professionals, and Factum Legal.",
    ],
    credentials: ["LLM", "B.A. LLB", "B.Com", "Company Secretary (CS)"],
    displayOrder: 0,
  },
  {
    slug: "aditi-gupta",
    name: "Aditi Gupta",
    title: "Partner, Head of Corporate Affairs",
    group: "LEADERSHIP" as const,
    bio: [
      "Aditi leads the firm's corporate affairs practice, advising on governance, compliance, and company law matters. She also acts as a scrutinizer in proceedings before the National Company Law Tribunal.",
      "Aditi serves as an independent director on the board of Rategain Travel Technologies Limited.",
    ],
    credentials: ["LLB", "Fellow Company Secretary (FCS)"],
    displayOrder: 1,
  },
  {
    slug: "gaurav-rana",
    name: "Gaurav Rana",
    title: "Partner",
    group: "LEADERSHIP" as const,
    bio: [
      "Gaurav is a partner at Indo Legal Services, working across the firm's corporate and dispute resolution practices.",
    ],
    credentials: [],
    displayOrder: 2,
  },
  {
    slug: "rakhi-agarwal",
    name: "Rakhi Agarwal",
    title: "Company Secretary",
    group: "LEADERSHIP" as const,
    bio: [
      "Rakhi is a practising Company Secretary with the firm, advising on corporate governance, secretarial compliance, and NCLT matters.",
    ],
    credentials: ["Company Secretary (CS)"],
    displayOrder: 3,
  },
  {
    slug: "nagesh-putighe",
    name: "Nagesh Putighe",
    title: "Mentor",
    group: "ADVISORY_BOARD" as const,
    bio: [
      "Nagesh advises the firm's leadership on strategy and practice development as a mentor to Indo Legal Services.",
    ],
    credentials: [],
    displayOrder: 0,
  },
  {
    slug: "ajitesh-kumar",
    name: "Ajitesh Kumar",
    title: "Associate",
    group: "TEAM" as const,
    bio: [
      "Ajitesh is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
    credentials: [],
    displayOrder: 0,
  },
  {
    slug: "japna-choudhary",
    name: "Japna Choudhary",
    title: "Associate",
    group: "TEAM" as const,
    bio: [
      "Japna is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
    credentials: [],
    displayOrder: 1,
  },
  {
    slug: "tanmay-sadh",
    name: "Tanmay Sadh",
    title: "Associate",
    group: "TEAM" as const,
    bio: [
      "Tanmay is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
    credentials: [],
    displayOrder: 2,
  },
  {
    slug: "tanmay-agarwal",
    name: "Tanmay Agarwal",
    title: "Associate",
    group: "TEAM" as const,
    bio: [
      "Tanmay is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
    credentials: [],
    displayOrder: 3,
  },
  {
    slug: "rohit-kumar-keshari",
    name: "Rohit Kumar Keshari",
    title: "Associate",
    group: "TEAM" as const,
    bio: [
      "Rohit is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
    credentials: [],
    displayOrder: 4,
  },
  {
    slug: "rohit-verma",
    name: "Rohit Verma",
    title: "Associate",
    group: "TEAM" as const,
    bio: [
      "Rohit is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
    credentials: [],
    displayOrder: 5,
  },
  {
    slug: "kritika-mehrotra",
    name: "Kritika Mehrotra",
    title: "Associate",
    group: "TEAM" as const,
    bio: [
      "Kritika is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
    credentials: [],
    displayOrder: 6,
  },
];

const insights = [
  {
    slug: "data-protection-compliance-checklist",
    title: "Building a Data Protection Compliance Programme in India",
    category: "Data Privacy & Technology",
    publishedAt: new Date("2026-06-02"),
    summary:
      "A practical overview of the governance steps businesses are prioritising as India's data protection framework comes into force.",
    body: [
      "As India's data protection framework comes into force, businesses are moving from a compliance checklist mindset to building durable data governance programmes. This shift matters because the obligations extend beyond a one-time filing — they touch how data is collected, stored, shared, and eventually deleted.",
      "A practical starting point is a data mapping exercise: identifying what personal data is collected, from whom, for what purpose, and where it is stored or transferred. This map becomes the foundation for consent mechanisms, retention schedules, and breach-response plans.",
      "Businesses should also revisit vendor and processor agreements, since liability for a data breach can extend up the contractual chain. Clear data processing clauses, audit rights, and breach notification timelines should be standard in any new or renewed contract.",
      "Finally, governance is not a one-time project. Periodic internal audits, employee training, and a designated point of accountability (whether a formal Data Protection Officer or an equivalent internal owner) help ensure the programme keeps pace with both the business and the regulation.",
    ],
  },
  {
    slug: "ibc-resolution-timelines",
    title: "IBC Resolution Timelines: What Creditors Should Track",
    category: "Insolvency & Restructuring",
    publishedAt: new Date("2026-05-18"),
    summary:
      "Key procedural milestones creditors and resolution applicants should monitor through the corporate insolvency resolution process.",
    body: [
      "The corporate insolvency resolution process (CIRP) under the Insolvency and Bankruptcy Code runs on a tight statutory clock, and missed milestones can materially affect a creditor's or resolution applicant's position.",
      "From the admission of a CIRP application, the process is intended to conclude within a defined timeline, extendable in limited circumstances. Creditors should track the constitution of the Committee of Creditors, the invitation and evaluation of resolution plans, and the timelines for objections before the National Company Law Tribunal.",
      "Resolution applicants, in particular, should pay close attention to due diligence windows and plan submission deadlines, since late or non-compliant submissions are routinely rejected on technical grounds.",
      "Staying ahead of these milestones — rather than reacting to them — remains the most effective way for creditors and applicants to protect their position through the process.",
    ],
  },
  {
    slug: "merger-control-thresholds",
    title: "Merger Control in India: Assessing Notification Thresholds",
    category: "Competition Law & Antitrust",
    publishedAt: new Date("2026-04-27"),
    summary:
      "How transaction parties should approach early-stage assessment of combination notification requirements before the CCI.",
    body: [
      "Determining whether a transaction requires notification to the Competition Commission of India starts with an early, careful assessment of asset and turnover thresholds — both at the level of the parties and, where relevant, their groups.",
      "Because these thresholds are assessed on a consolidated basis, deal teams should build the analysis into the earliest stages of transaction planning, rather than treating it as a closing-stage formality.",
      "Where a filing is required, timing matters: parties should factor in the review period into the overall transaction timeline and closing conditions, since closing ahead of approval can expose the parties to regulatory risk.",
      "A disciplined, early assessment of notification thresholds reduces the risk of delay and keeps the transaction timeline predictable for all parties involved.",
    ],
  },
  {
    slug: "cross-border-investment-structuring",
    title: "Structuring Cross-Border Investment into Indian Companies",
    category: "Private Equity & Venture Capital",
    publishedAt: new Date("2026-03-11"),
    summary:
      "Considerations for foreign investors and portfolio companies when structuring inbound investment under current FEMA rules.",
    body: [
      "Foreign investment into Indian companies sits at the intersection of company law, exchange control regulation, and sector-specific policy — and getting the structure right at the outset avoids costly restructuring later.",
      "Investors should assess the applicable route (automatic or government approval) based on the target sector, and confirm pricing and valuation compliance under FEMA at the time of allotment or transfer.",
      "Instrument choice — equity, compulsorily convertible instruments, or debt — carries different regulatory and repatriation consequences, and should be aligned with the investor's exit strategy from the outset.",
      "Portfolio companies, in turn, should build FEMA compliance (including reporting to the Reserve Bank of India) into their regular corporate secretarial calendar, not just at the time of a fundraise.",
    ],
  },
  {
    slug: "arbitration-clause-drafting",
    title: "Drafting Arbitration Clauses That Anticipate Disputes",
    category: "Arbitration & Mediation",
    publishedAt: new Date("2026-02-09"),
    summary:
      "Common drafting gaps in commercial contracts that complicate enforcement once a dispute has already arisen.",
    body: [
      "An arbitration clause is often drafted at the point in a negotiation when parties are least focused on disputes — which is exactly why so many clauses fail to anticipate how a real disagreement is likely to unfold.",
      "Common gaps include ambiguity over the seat and venue of arbitration, unclear language on the number and appointment of arbitrators, and silence on interim relief and confidentiality.",
      "A well-drafted clause should also address the scope of arbitrable disputes clearly, to avoid satellite litigation over whether a particular dispute even falls within the clause.",
      "Investing time in the dispute resolution clause during negotiation — rather than treating it as boilerplate — materially reduces the cost and uncertainty of resolving a dispute later.",
    ],
  },
  {
    slug: "employer-obligations-termination",
    title: "Employer Obligations in Termination and Restructuring",
    category: "Employment & Labour",
    publishedAt: new Date("2026-01-14"),
    summary:
      "A compliance-first framework for employers navigating workforce restructuring under Indian labour law.",
    body: [
      "Workforce restructuring in India sits under a layered framework of central and state labour legislation, and the applicable obligations shift depending on the size of the establishment and the category of employees involved.",
      "Before initiating any restructuring, employers should confirm notice and consultation requirements, applicable severance calculations, and any approval requirements that may apply to larger establishments.",
      "Documentation matters as much as substance: clear communication of the basis for termination, adherence to any internal policy commitments, and accurate final settlement calculations all reduce downstream dispute risk.",
      "A compliance-first approach — planned well before implementation — remains the most effective way for employers to manage the legal risk that comes with workforce restructuring.",
    ],
  },
];

async function main() {
  console.log("Seeding people...");
  for (const person of people) {
    await prisma.person.upsert({
      where: { slug: person.slug },
      update: person,
      create: person,
    });
  }

  console.log("Seeding insights...");
  for (const insight of insights) {
    const data = {
      ...insight,
      body: insight.body.join("\n\n"),
      published: true,
    };
    await prisma.insight.upsert({
      where: { slug: insight.slug },
      update: data,
      create: data,
    });
  }

  const adminEmail = process.env.ADMIN_SEED_EMAIL;
  const adminPassword = process.env.ADMIN_SEED_PASSWORD;
  const adminName = process.env.ADMIN_SEED_NAME ?? "Admin";

  if (!adminEmail || !adminPassword) {
    console.warn(
      "Skipping admin user seed — set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD in .env.local to create the first login."
    );
  } else {
    console.log(`Seeding super admin account (${adminEmail})...`);
    const passwordHash = await hashPassword(adminPassword);
    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: { passwordHash, name: adminName, role: "SUPER_ADMIN" },
      create: {
        email: adminEmail,
        passwordHash,
        name: adminName,
        role: "SUPER_ADMIN",
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
