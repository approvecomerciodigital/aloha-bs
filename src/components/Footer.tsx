import { Logo } from "@/components/Logo";
import { NAV, SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="ft">
      <div className="container ft__top">
        <Logo className="ft__logo" />
        <nav className="ft__nav" aria-label="Rodapé">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="container ft__bottom">
        <p>
          © {new Date().getFullYear()} {SITE.name} · {SITE.address.street}, {SITE.address.district} · {SITE.address.city}
        </p>
        <a href={SITE.instagram} target="_blank" rel="noopener">
          {SITE.handle}
        </a>
      </div>
      <div className="container">
        <div data-rise>
          <Logo className="ft__giant" label="" />
        </div>
      </div>
    </footer>
  );
}
