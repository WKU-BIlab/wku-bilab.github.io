// Site-wide singletons (identity, contact, social, navigation).
// Kept here rather than in a content collection so layout components can
// import them directly.
//
// ⚙️  EDIT THIS FIRST: replace every placeholder below with your lab's details.
//    (Tip: ask Claude to "fill in src/data/site.ts for my lab" and paste your
//    name, institution, and a one-line mission.)

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  pi: string;
  institution: string;
  university: string;
  url: string;
  description: string;
  email: string;
  phone: string;
  address: string[];
  mapQuery: string;
  social: {
    scholar?: string;
    twitter?: string;
    github?: string;
  };
  nav: NavItem[];
}

export const site: SiteConfig = {
  name: "Bioinformatics Laboratory",
  shortName: "BI Lab",
  pi: "Yunju Jo",
  institution: "College of Medicine",
  university: "Wonkwang University",
  // Your production URL (used for canonical links + sitemap). Set your domain.
  url: "https://wku-bilab.github.io",
  description:
    "We integrate multi-omics, bioinformatics, artificial intelligence, and biomedical big data analytics " +
    "to understand complex biological systems, discover novel biomarkers, and advance precision medicine.",
  email: "yunjujo1029@wku.ac.kr",
  phone: "010-4119-0839",
  address: [
    "Bioinformatics Laboratory",
    "College of Medicine",
    "Wonkwang University",
    "Iksan, Republic of Korea",
  ],
  mapQuery: "Wonkwang University College of Medicine, Iksan, South Korea",
  social: {
    // scholar: "",
    // twitter: "",
    github: "https://github.com/WKU-BIlab",
  },
  nav: [
    { label: "People", href: "/people" },
    { label: "Research", href: "/research" },
    { label: "Publications", href: "/publications" },
    { label: "Figures", href: "/figures" },
    { label: "Lab Life", href: "/lab-life" },
    { label: "Contact", href: "/contact" },
  ],
};
