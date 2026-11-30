import Image from "next/image";
import Link from "next/link";
import {
  KANTOCO_PAGE_URL,
  SAMPLE_LABEL,
  type LandingPhoto,
  type LandingShop,
} from "@/lib/landing-samples";
import "./landing.css";

function Credit({ photo }: { photo: LandingPhoto }) {
  return (
    <>
      <a href={photo.sourceHref}>{photo.author}</a>
      {", "}
      <a href={photo.licenseHref}>{photo.license}</a>
      {photo.note ? `. ${photo.note}` : "."}
    </>
  );
}

function CornerMap({ shop }: { shop: LandingShop }) {
  const label = `${shop.name} on a made-up corner of ${shop.streets.across} and ${shop.streets.down}, ${shop.barangay}, ${shop.city}`;
  return (
    <svg className="lp-map" viewBox="0 0 360 228" role="img" aria-label={label}>
      <rect className="lp-map-paper" x="0" y="0" width="360" height="228" />
      <rect className="lp-map-road" x="18" y="96" width="324" height="36" rx="3" />
      <rect className="lp-map-road" x="154" y="16" width="36" height="196" rx="3" />
      <rect className="lp-map-block" x="206" y="40" width="92" height="44" rx="2" />
      <text className="lp-map-shop" x="252" y="67" textAnchor="middle">
        {shop.trade}
      </text>
      <circle className="lp-map-pin" cx="172" cy="114" r="8" />
      <circle className="lp-map-pin-ring" cx="172" cy="114" r="15" />
      <text className="lp-map-street" x="180" y="156" textAnchor="middle">
        {shop.streets.across}
      </text>
      <text
        className="lp-map-street"
        x="96"
        y="118"
        textAnchor="middle"
        transform="rotate(-90 96 118)"
      >
        {shop.streets.down}
      </text>
    </svg>
  );
}

export function ShopLanding({ shop }: { shop: LandingShop }) {
  const place = `${shop.barangay}, ${shop.city}`;
  return (
    <article className="lp" data-theme={shop.theme}>
      <header className="lp-top">
        <p className="lp-sample">{SAMPLE_LABEL}</p>
        <a
          className="lp-top-cta"
          href={KANTOCO_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="lp-sr">Messenger. </span>
          Message
          <span className="lp-sr">. {shop.cta}. Opens the KantoCo Page.</span>
        </a>
      </header>

      <div className="lp-scroll">
      <main id="shop">
        <section className="lp-hero" aria-label={shop.name}>
          <div className="lp-hero-photo">
            <Image
              src={shop.hero.src}
              alt={shop.hero.alt}
              fill
              preload
              sizes="(min-width: 900px) 58vw, 100vw"
            />
            <p className="lp-hero-credit">
              Photo: <Credit photo={shop.hero} />
            </p>
          </div>
          <div className="lp-intro">
            <p className="lp-trade">{shop.trade}</p>
            <h1>{shop.name}</h1>
            <p className="lp-place">{place}</p>
            <p className="lp-offer">{shop.offer}</p>
            <a
              className="lp-cta"
              href={KANTOCO_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {shop.cta}
            </a>
            <p className="lp-channel-note">
              Messenger, or WhatsApp when a shop has a number. This sample
              opens the KantoCo Page.
            </p>
          </div>
        </section>

        <section className="lp-offer" id="list" aria-labelledby="lp-list-title">
          <div className="lp-wrap">
            <p className="lp-sample lp-sample-inline">{SAMPLE_LABEL}</p>
            <h2 id="lp-list-title">{shop.listTitle}</h2>
            <p className="lp-list-note">{shop.listNote}</p>
            <ul className="lp-list">
              {shop.items.map((item) => (
                <li key={item.name}>
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.detail}</small>
                  </span>
                  <b>{item.price}</b>
                </li>
              ))}
            </ul>
            {shop.extra ? (
              <aside className="lp-extra">
                <h3>{shop.extra.title}</h3>
                <p>{shop.extra.body}</p>
              </aside>
            ) : null}
          </div>
        </section>

        <section className="lp-photos" id="photos" aria-labelledby="lp-photos-title">
          <div className="lp-wrap">
            <p className="lp-sample lp-sample-inline">{SAMPLE_LABEL}</p>
            <h2 id="lp-photos-title">Photos</h2>
            <p className="lp-list-note">
              Free-license stock, credited below. Not pictures of this shop.
            </p>
          </div>
          <ul className="lp-strip">
            {shop.photos.map((photo) => (
              <li key={photo.src}>
                <div className="lp-shot">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 900px) 30vw, 78vw"
                  />
                </div>
                <p>{photo.caption}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="lp-visit" id="hours" aria-label="Hours and the corner">
          <div className="lp-wrap lp-visit-grid">
            <div>
              <p className="lp-sample lp-sample-inline">{SAMPLE_LABEL}</p>
              <h2>Hours</h2>
              <dl className="lp-hours">
                {shop.hours.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="lp-hours-note">{shop.hoursNote}</p>
            </div>
            <div id="corner">
              <h2>The corner</h2>
              <CornerMap shop={shop} />
              <p className="lp-address">
                {shop.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
              <p className="lp-map-note">{shop.mapNote}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-foot">
        <p className="lp-sample">{SAMPLE_LABEL}</p>
        <p>
          Fictional {shop.trade.toLowerCase()} in {place}. Not a client. No
          reviews on this page.
        </p>
        <ul>
          <li>
            Hero: <Credit photo={shop.hero} />
          </li>
          {shop.photos.map((photo) => (
            <li key={photo.src}>
              {photo.caption}: <Credit photo={photo} />
            </li>
          ))}
        </ul>
        <p>
          <Link href="/">KantoCo</Link>
        </p>
      </footer>
      </div>

      <div className="lp-bottom">
        <p className="lp-bottom-label">{SAMPLE_LABEL}</p>
        <div className="lp-bottom-actions">
          <a
            className="lp-bottom-cta"
            href={KANTOCO_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <small>Messenger</small>
            {shop.cta}
          </a>
          <a
            className="lp-bottom-wa"
            href={KANTOCO_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
            <span className="lp-sr">
              . Opens the KantoCo Page. This sample has no shop WhatsApp number.
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
