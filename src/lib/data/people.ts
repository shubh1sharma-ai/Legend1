export type PersonGroup = "Leadership" | "Advisory Board" | "Team";

export type Person = {
  slug: string;
  name: string;
  title: string;
  group: PersonGroup;
  bio: string[];
  credentials?: string[];
};

export const people: Person[] = [
  {
    slug: "ashutosh-gupta",
    name: "Ashutosh Gupta",
    title: "Founder & Managing Partner",
    group: "Leadership",
    bio: [
      "Ashutosh founded Indo Legal Services and leads the firm's corporate advisory and litigation practices. He appears regularly before the Supreme Court of India, the High Courts, and the National Company Law Tribunal and its Appellate Tribunal.",
      "Before founding ILS, Ashutosh practised with the Chambers of Ashok Chabbra, Corporate Professionals, and Factum Legal.",
    ],
    credentials: ["LLM", "B.A. LLB", "B.Com", "Company Secretary (CS)"],
  },
  {
    slug: "aditi-gupta",
    name: "Aditi Gupta",
    title: "Partner, Head of Corporate Affairs",
    group: "Leadership",
    bio: [
      "Aditi leads the firm's corporate affairs practice, advising on governance, compliance, and company law matters. She also acts as a scrutinizer in proceedings before the National Company Law Tribunal.",
      "Aditi serves as an independent director on the board of Rategain Travel Technologies Limited.",
    ],
    credentials: ["LLB", "Fellow Company Secretary (FCS)"],
  },
  {
    slug: "gaurav-rana",
    name: "Gaurav Rana",
    title: "Partner",
    group: "Leadership",
    bio: [
      "Gaurav is a partner at Indo Legal Services, working across the firm's corporate and dispute resolution practices.",
    ],
  },
  {
    slug: "rakhi-agarwal",
    name: "Rakhi Agarwal",
    title: "Company Secretary",
    group: "Leadership",
    bio: [
      "Rakhi is a practising Company Secretary with the firm, advising on corporate governance, secretarial compliance, and NCLT matters.",
    ],
    credentials: ["Company Secretary (CS)"],
  },
  {
    slug: "nagesh-putighe",
    name: "Nagesh Putighe",
    title: "Mentor",
    group: "Advisory Board",
    bio: [
      "Nagesh advises the firm's leadership on strategy and practice development as a mentor to Indo Legal Services.",
    ],
  },
  {
    slug: "ajitesh-kumar",
    name: "Ajitesh Kumar",
    title: "Associate",
    group: "Team",
    bio: [
      "Ajitesh is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
  },
  {
    slug: "japna-choudhary",
    name: "Japna Choudhary",
    title: "Associate",
    group: "Team",
    bio: [
      "Japna is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
  },
  {
    slug: "tanmay-sadh",
    name: "Tanmay Sadh",
    title: "Associate",
    group: "Team",
    bio: [
      "Tanmay is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
  },
  {
    slug: "tanmay-agarwal",
    name: "Tanmay Agarwal",
    title: "Associate",
    group: "Team",
    bio: [
      "Tanmay is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
  },
  {
    slug: "rohit-kumar-keshari",
    name: "Rohit Kumar Keshari",
    title: "Associate",
    group: "Team",
    bio: [
      "Rohit is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
  },
  {
    slug: "rohit-verma",
    name: "Rohit Verma",
    title: "Associate",
    group: "Team",
    bio: [
      "Rohit is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
  },
  {
    slug: "kritika-mehrotra",
    name: "Kritika Mehrotra",
    title: "Associate",
    group: "Team",
    bio: [
      "Kritika is an associate at Indo Legal Services, supporting the firm's corporate and dispute resolution matters.",
    ],
  },
];

export const personGroups: PersonGroup[] = ["Leadership", "Advisory Board", "Team"];

export function getPerson(slug: string) {
  return people.find((person) => person.slug === slug);
}
