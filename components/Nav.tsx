const links = [
  { href: "/#data", label: "Live air" },
  { href: "/#projects", label: "Research" },
  { href: "/#instruments", label: "Instruments" },
  { href: "/#team", label: "People" },
  { href: "/recent-work", label: "Recent work" },
  { href: "/#learn", label: "Learn" },
];

export default function Nav() {
  return (
    <header className="nav-header">
      <nav aria-label="Main" className="container nav">
        <a href="/" className="nav-brand">
          <img src="/lilaq-logo.png" alt="" width="36" height="36" className="nav-logo" />
          <span>LILAQ</span>
        </a>
        <div className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
