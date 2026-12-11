import { DATA } from "@/data/resume";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, MapPin, Film } from "lucide-react";
import { PortfolioMotion } from "@/components/portfolio-motion";
import AchievementsSection from "@/components/section/achievements-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import ContactSection from "@/components/section/contact-section";

export default function Page() {
  const jsonLdContent = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: DATA.name,
      url: DATA.url,
      image: `${DATA.url}${DATA.avatarUrl}`,
      jobTitle: "Full Stack Developer",
      worksFor: DATA.work.filter(job => job.end === "Present").map(job => ({
        "@type": "Organization", name: job.company, url: job.href,
      })),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      email: DATA.contact.email,
      alumniOf: DATA.education.map((edu) => ({
        "@type": "CollegeOrUniversity",
        name: edu.school,
        url: edu.href,
      })),
      knowsAbout: DATA.skills.map((skill) => skill.name),
      sameAs: [
        "https://github.com/kartvirya",
        "https://www.linkedin.com/in/bikashsharma619/",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: DATA.name,
      url: DATA.url,
      description: DATA.description,
    },
  ])
    .replace(/</g, "\\u003c");

  return (
    <PortfolioMotion>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: jsonLdContent }}
      />
      <header className="masthead">
        <a className="signature" href="#hero" aria-label="Bikash Sharma, home">{DATA.initials}<span>.</span></a>
        <nav aria-label="Portfolio links"><a href="#work">Experience</a><Link href="/blog">Blog</Link><a href="#contact">Contact <ArrowUpRight size={14} aria-hidden /></a></nav>
      </header>
      <section id="hero" className="intro">
        <div className="intro-copy">
          <p className="eyebrow role" data-intro>{DATA.role}</p>
          <h1 data-intro>{DATA.name}</h1>
          <p className="intro-summary" data-intro>{DATA.summary}</p>
          <div className="actions" data-intro>
            <a className="primary-action" href="#projects">View projects <ArrowDown size={16} aria-hidden /></a>
            <a className="secondary-action" href={DATA.cvUrl} download><Download size={16} aria-hidden />Download CV</a>
          </div>
        </div>
        <figure className="portrait" data-intro>
          <Image src="/me.png" alt="Bikash Sharma" width={408} height={408} sizes="(max-width: 600px) 100px, 240px" priority />
          <figcaption><MapPin size={14} aria-hidden />{DATA.location}</figcaption>
        </figure>
      </section>
      <ProjectsSection />
      <section id="work" data-reveal>
        <h2 className="section-title">Work experience</h2>
        <WorkSection />
      </section>
      <AchievementsSection />
      <div className="background-grid">
        <section id="education" data-reveal>
          <h2 className="section-title">Education</h2>
          {DATA.education.map(edu => <div className="education-row" key={edu.school}>
            <p className="eyebrow">{edu.start === edu.end ? edu.end : `${edu.start} – ${edu.end}`}</p>
            <a className="text-link" href={edu.href} target="_blank" rel="noreferrer">{edu.school}<ArrowUpRight size={14} aria-hidden /></a>
            <p>{edu.degree}</p>
          </div>)}
        </section>
        <section id="skills" data-reveal>
          <h2 className="section-title">Skills</h2>
          <ul className="tech-list skill-list">{DATA.skills.map(skill => <li key={skill.name}>{skill.name}</li>)}</ul>
        </section>
      </div>
      <section id="interests" className="interests" data-reveal>
        <Film size={26} strokeWidth={1.5} aria-hidden />
        <div>
          <h2 className="section-title">Biking & video editing</h2>
          <p>Motorbiking is my favourite reason to get away from a screen. Back at my desk, I turn ride footage into short edits for my TikTok channel, The Moto Guru.</p>
          <a className="text-link" href={DATA.contact.social["Video Editing"].url} target="_blank" rel="noreferrer">Watch my edits on TikTok <ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </section>
      <ContactSection />
    </PortfolioMotion>
  );
}
