import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-block" data-reveal>
      <h2 className="section-title">Get in touch</h2>
      <a className="contact-email" href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}<ArrowUpRight aria-hidden /></a>
      <div className="project-links">
        <a
          className="text-link"
          href={`https://wa.me/${DATA.contact.tel.replace(/\D/g, "")}`}
          target="_blank"
          rel="noreferrer"
        >
          Chat on WhatsApp <ArrowUpRight size={14} aria-hidden />
        </a>
        <a href={`tel:${DATA.contact.tel}`}>{DATA.contact.tel}</a>
        {[DATA.contact.social.GitHub, DATA.contact.social.LinkedIn].map(item => (
          <a className="text-link" href={item.url} key={item.name} target="_blank" rel="noreferrer">{item.name}<ArrowUpRight size={14} aria-hidden /></a>
        ))}
      </div>
    </section>
  );
}
