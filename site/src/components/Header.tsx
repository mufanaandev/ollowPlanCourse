import { Intro } from "./intro/Intro";
import { OsSwitch } from "./os/OsSwitch";

const links = [
  { href: "#setup", label: "Set up your computer" },
  { href: "#project", label: "The project" },
  { href: "#run", label: "Run it" },
  { href: "#trouble", label: "Troubleshooting" },
];

export function Header() {
  return (
    <header className="header">
      <span className="brand">Presentation</span>
      <nav>
        <OsSwitch />
        <Intro />
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
