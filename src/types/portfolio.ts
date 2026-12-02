export type SectionId =
  | "index"
  | "systems"
  | "lab"
  | "experience"
  | "capabilities"
  | "foundation"
  | "contact";

export type SectionNumber = "00" | "01" | "02" | "02A" | "03" | "04" | "05";

export type NavigationItem = {
  number: SectionNumber;
  id: string;
  label: string;
};

export type NowLabel = "Building" | "Education" | "Focus";

export type NowItem = {
  label: NowLabel;
  value: string;
};

export type Profile = {
  email: string;
  name: string;
  shortRole: string;
  headline: string;
  summary: string;
  location: string;
  opportunity: string;
  github: string;
  linkedin: string;
  now: readonly [NowItem, NowItem, NowItem];
};

export type SocialLink = {
  label: "GitHub" | "LinkedIn";
  href: string;
};

export type Contact = {
  heading: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  category: "Software" | "Hardware";
  subtitle: string;
  field: string;
  summary: string;
  technologies: readonly string[];
  status: string;
  repositoryUrl: string;
};

export type Experience = {
  organization: string;
  role: string;
  dates: string;
  category: string;
  logo?: string;
  workMode?: "Remote" | "Hybrid" | "On-site";
  tags: readonly string[];
  location: string;
  highlights: readonly [string, string];
};

export type CapabilityDomain =
  | "Embedded & Firmware"
  | "Electronics & Hardware Design"
  | "Robotics & Autonomous Systems"
  | "Digital Design & FPGA"
  | "Software Engineering"
  | "Testing & Development Tools";

export type CapabilityRow = {
  domain: CapabilityDomain;
  skills: readonly string[];
  evidence: readonly string[];
};

export type UniversityEducation = {
  institution: "The University of Texas at Dallas";
  credential: "Bachelor of Science in Computer Engineering";
  dates: "Aug 2025 – May 2029";
  standing: "Sophomore";
  activities: readonly string[];
  foundation: readonly string[];
};

export type Education = {
  university: UniversityEducation;
};

export type Credential = {
  slug: string;
  issuer: string;
  name: string;
  issued: string;
  credentialId?: string;
  url?: string;
};
