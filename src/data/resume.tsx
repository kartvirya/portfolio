import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, BriefcaseBusiness, PanelsTopLeft } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";

export const DATA = {
  name: "Bikash Sharma",
  initials: "BS",
  url: "https://bikashsharma.com",
  location: "Kathmandu, Nepal",
  locationLink: "https://www.google.com/maps/place/Kathmandu,+Nepal",
  role: "Full Stack Developer",
  description: "Full Stack Developer in Kathmandu, Nepal. I build ticketing, commerce, and ordering systems with SvelteKit, Django, and React.",
  summary: "I build the tools behind ticket sales, online shops, and restaurant orders. At Tickt / Outix, I work across the SvelteKit interface and Django APIs.",
  cvUrl: "/Bikash-Sharma-CV.pdf",
  avatarUrl: "/me.webp",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "SvelteKit" },
    { name: "Tailwind CSS" },
    { name: "Node.js", icon: Nodejs },
    { name: "Python / Django", icon: Python },
    { name: "REST APIs" },
    { name: "Firebase" },
    { name: "Figma" },
    { name: "Penetration Testing" },
    { name: "SEO / Digital Marketing" },
    { name: "Git / GitHub" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#work", icon: BriefcaseBusiness, label: "Work" },
    { href: "/#projects", icon: PanelsTopLeft, label: "Projects" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "bikashtail619@gmail.com",
    tel: "+9779764833730",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/kartvirya",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/bikashsharma619/",
        icon: Icons.linkedin,
        navbar: true,
      },
      "Video Editing": {
        name: "Video editing channel on TikTok",
        url: "https://www.tiktok.com/@themoto.guru",
        icon: Icons.tiktok,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:bikashtail619@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Tickt / Outix",
      href: "https://tickt.co",
      badges: [],
      location: "Remote",
      title: "Full Stack Developer",
      logoUrl: "/tickt.png",
      start: "Dec 2024",
      end: "Present",
      description:
        "Build SvelteKit dashboards and Django APIs for event organisers. My work connects ticketing, registrations, memberships, and box-office sales so event teams can manage them in one place.",
    },
    {
      company: "V7 OS",
      href: "https://v7os.ae",
      badges: [],
      location: "Remote",
      title: "SEO Officer & Web Developer (part-time)",
      logoUrl: "/v7os.webp",
      start: "2024",
      end: "Present",
      description:
        "Maintain the industrial sourcing website for UAE and MEA buyers. I use keyword research to shape product pages and fix technical issues that affect search visibility.",
    },
    {
      company: "Bugv",
      href: "https://bugv.io",
      badges: [],
      location: "Nepal",
      title: "Junior Security Analyst",
      logoUrl: "/bugv.webp",
      start: "Sept 2023",
      end: "Dec 2024",
      description:
        "Conducted vulnerability assessments and penetration tests on web applications and REST APIs. Documented findings using OWASP and industry-standard frameworks. Active bug bounty researcher on HackerOne with successful reports on major platforms like inDrive.",
    },
    {
      company: "Bugv & Cynical Technology",
      href: "https://bugv.io",
      badges: [],
      location: "Nepal",
      title: "Digital Marketing and SEO Officer",
      logoUrl: "/bugv.webp",
      start: "Feb 2022",
      end: "July 2023",
      description:
        "Managed SEO strategies, keyword research, on-page optimization, and technical SEO improvements. Planned and implemented digital marketing campaigns across social media, search engines, and email marketing channels. Monitored performance analytics and optimized campaigns to improve ROI and conversion rates.",
    },
    {
      company: "Subisu",
      href: "https://www.subisu.net.np",
      badges: [],
      location: "Kathmandu, Nepal",
      title: "Technical Support Representative",
      logoUrl: "/subisu.webp",
      start: "Feb 2022",
      end: "July 2023",
      description:
        "Handled technical support, router/configuration faults, and network issue escalations for ISP customers.",
    },
  ],
  education: [
    {
      school: "Lord Buddha Education Foundation",
      href: "https://www.lbef.edu.np",
      degree:
        "Bachelor's in Computer Science & Information Technology (BScIT)",
      logoUrl: "/lbef.webp",
      start: "2022",
      end: "2025",
    },
    {
      school: "Liverpool International College",
      href: "https://liverpool.edu.np",
      degree: "+2 in Management",
      logoUrl: "/liverpool.webp",
      start: "2018",
      end: "2020",
    },
    {
      school: "The Insight Vision School, Kathmandu",
      href: "https://tivs.edu.np",
      degree: "Secondary Education Examination",
      logoUrl: "/insight-vision.webp",
      start: "2018",
      end: "2018",
    },
  ],
  projects: [
    {
      title: "Tickt",
      category: "Event commerce",
      dates: "Ongoing",
      href: "https://tickt.co",
      description: "I build SvelteKit interfaces and Django APIs for the teams selling tickets, registering attendees, and running the box office.",
      technologies: ["SvelteKit", "Django", "REST APIs"],
      links: [{ type: "Visit Tickt", href: "https://tickt.co" }],
      image: "/projects/tickt.webp",
      alt: "Tickt's public event commerce website",
    },
    {
      title: "Digital QR Ordering",
      category: "Hospitality",
      dates: "2025–2026",
      href: "https://github.com/kartvirya/digitalqrfrontend",
      description: "Guests scan a table or room code to order. The kitchen tracks each order through service, and staff issue an itemised bill.",
      technologies: ["React", "Django", "PostgreSQL"],
      links: [
        { type: "Frontend", href: "https://github.com/kartvirya/digitalqrfrontend" },
        { type: "Backend", href: "https://github.com/kartvirya/digitalqrbackend" },
      ],
      image: "/projects/digital-qr.webp",
      alt: "Digital QR Ordering restaurant interface",
    },
    {
      title: "SB Vision E-commerce",
      category: "Retail",
      dates: "2026",
      href: "https://sbvision.com.np",
      description: "A Nepalese electronics storefront that connects the product catalogue, eSewa checkout, and delivery tracking.",
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      links: [{ type: "Visit store", href: "https://sbvision.com.np" }, { type: "Build notes", href: "/blog/nextjs-ecommerce-production" }],
      image: "/projects/sb-vision.webp",
      alt: "SB Vision's mobile phones and accessories storefront",
    },
    {
      title: "SB Vision IMS",
      category: "Retail operations",
      dates: "2026",
      href: "https://github.com/kartvirya/SbVisionIms",
      description: "A back-office application for tracking stock, recording sales, billing customers, and managing vendor accounts.",
      technologies: ["Django", "Python", "Bootstrap"],
      links: [
        { type: "Source code", href: "https://github.com/kartvirya/SbVisionIms" },
        { type: "Public store", href: "https://sbvision.com.np" },
      ],
      image: "/projects/ims.webp",
      alt: "SB Vision inventory dashboard showing stock totals and demo inventory",
    },
    {
      title: "EduConnect (StudyLink)",
      category: "Education",
      dates: "2025",
      href: "https://github.com/kartvirya/studylink",
      description: "Students can browse college profiles and submit applications. College staff can review them from a shared dashboard.",
      technologies: ["React", "Express", "PostgreSQL"],
      links: [{ type: "Source code", href: "https://github.com/kartvirya/studylink" }],
      image: "/projects/educonnect.webp",
      alt: "EduConnect college discovery interface",
    },
  ],
  achievements: [
    {
      title: "HackerOne security research",
      date: "2023 – Present",
      description: "Reported web application vulnerabilities through HackerOne, including accepted findings for inDrive.",
      href: "/blog/hackerone-bug-bounty-journey",
      linkLabel: "Read my research notes",
    },
    {
      title: "7+ freelance projects delivered",
      date: "2022 – Present",
      description: "Delivered full-stack web projects for international clients on Fiverr, from initial design through launch.",
      href: "https://www.fiverr.com/betechy",
      linkLabel: "View my Fiverr profile",
    },
  ],
  hackathons: [] as ReadonlyArray<{
    title: string;
    dates: string;
    location: string;
    description: string;
    image: string;
    mlh?: string;
    win?: string;
    icon?: string;
    links?: ReadonlyArray<{
      title: string;
      icon: React.ReactNode;
      href: string;
    }>;
  }>,
} as const;
