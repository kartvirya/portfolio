import { DATA } from "@/data/resume";
import { ModeToggle } from "@/components/mode-toggle";

export default function Navbar() {
  return (
    <nav aria-label="Primary" className="bottom-nav">
      {DATA.navbar.map(item => (
        <a href={item.href} key={item.href}>
          <item.icon size={16} aria-hidden /><span>{item.label}</span>
        </a>
      ))}
      <ModeToggle className="nav-theme" />
    </nav>
  );
}
