import { DATA } from "@/data/resume";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AchievementsSection() {
  return (
    <section id="achievements">
      <h2 className="section-title">Research & freelance work</h2>
      <div className="highlights">
        {DATA.achievements.map(item => (
          <article key={item.title} data-reveal>
            <p className="eyebrow">{item.date}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <Link className="text-link" href={item.href}>{item.linkLabel}<ArrowRight size={15} aria-hidden /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
