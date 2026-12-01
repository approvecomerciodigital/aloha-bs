import { ArrowUpRight, Instagram, Pin, WhatsApp } from "@/components/Icons";
import { SITE } from "@/data/site";

/** Visite / contato. */
export function Visit() {
  const phones = Object.values(SITE.phones);
  return (
    <section className="vs" id="contato" aria-labelledby="vs-title">
      <div className="container vs__grid">
        <div className="vs__copy">
          <p className="eyebrow eyebrow--light" data-fade>
            Visite a Aloha
          </p>
          <h2 id="vs-title" className="section-title section-title--light" data-split>
            Pé na areia, <em>sem pegar estrada.</em>
          </h2>

          <a className="vs__address" href={SITE.address.maps} target="_blank" rel="noopener" data-fade="0.1">
            <Pin width={22} height={22} />
            <span>
              <b>{SITE.address.street}</b>
              {SITE.address.district} · {SITE.address.city}
            </span>
            <ArrowUpRight width={20} height={20} />
          </a>

          <ul className="vs__phones" data-stagger>
            {phones.map((p) => (
              <li key={p.display}>
                <a href={p.href} target="_blank" rel="noopener">
                  <small>{p.label}</small>
                  <span>
                    <WhatsApp width={18} height={18} /> {p.display}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <dl className="vs__hours" data-fade="0.1">
            <div>
              <dt>Day Use · Seg a Sex</dt>
              <dd>a partir das 14h</dd>
            </div>
            <div>
              <dt>Day Use · Sáb e Dom</dt>
              <dd>a partir das 8h</dd>
            </div>
          </dl>

          <a className="vs__ig" href={SITE.instagram} target="_blank" rel="noopener" data-fade="0.15">
            <Instagram width={20} height={20} /> {SITE.handle} · {SITE.followers.toLocaleString("pt-BR")} seguidores
          </a>
        </div>

        <div className="vs__map" data-fade="0.1">
          <iframe
            title="Mapa — Aloha Beach Sports, Rua da França, 226, Eldorado, Contagem"
            src={SITE.address.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
