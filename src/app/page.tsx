import { BUCKETS, FEATURED_WORK } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { Placeholder } from "@/components/placeholder";

export default function Home() {
  return (
    <div className="frame">
      <main>
        {/* ============ HERO ============ */}
        <section className="hero">
          <div className="archangel">
            <span className="archangel-text">ARCHANGEL</span>
          </div>
          <div className="tag">Creative Studio</div>
        </section>

        {/* ============ SELECTED WORKS ============ */}
        <section id="selected-works" style={{ marginTop: 56 }}>
          <header className="section-head">
            <div className="num"></div>
            <div className="title">Selected Works</div>
            <div className="aside"></div>
          </header>

          <div className="work-grid">
            {FEATURED_WORK.map((w, i) => (
              <Reveal key={i} className={`work-tile ${w.k[1]}`}>
                <div className={`placeholder ${w.k[0]}`}>
                  <div className="top">
                    <span>PROJECT</span>
                    <span></span>
                  </div>
                  <div
                    className="big"
                    style={{ position: "absolute", bottom: 14, left: 14 }}
                  >
                    {w.p.toUpperCase()}
                  </div>
                  <div
                    className="mono mono-sm"
                    style={{ position: "absolute", bottom: 14, right: 14 }}
                  >
                    {w.yr}
                  </div>
                </div>
                <div className="tile-meta">
                  <span className="tile-title">{w.p}</span>
                  <span className="tile-yr">
                    {w.b} / {w.yr}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============ SERVICES FOR HIRE ============ */}
        <section id="services" style={{ marginTop: 96 }}>
          <header className="section-head section-bar">
            <div className="num"></div>
            <div className="title">Services for Hire</div>
            <div className="aside"></div>
          </header>

          <div className="buckets">
            {BUCKETS.map((b) => (
              <div key={b.slug} className="bucket-row" data-hover="true">
                <div className="num"></div>
                <div className="name">{b.name}</div>
                <div className="desc">{b.summary}</div>
                <div className="bucket-arrow"></div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ ABOUT ============ */}
        <section id="about" style={{ marginTop: 96 }}>
          <header className="section-head section-bar">
            <div className="num"></div>
            <div className="title">About, briefly</div>
            <div className="aside"></div>
          </header>

          <div className="about">
            <div className="side"></div>
            <div className="body">
              Archangel is a small studio that <em>art-directs careers</em> the
              way magazines art-direct issues — assigned, edited, printed and
              rotated. We work with DJs, rappers and producers across six
              service buckets, from cover-out to stage-front.{" "}
              <span className="pin">
                No retainers, no decks for decks&apos; sake.
              </span>
            </div>
            <div className="side side-r"></div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="site-footer">
        <div className="col" style={{ gridColumn: "1 / 2" }}>
          <h6>Studio</h6>
          <p
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: 22,
              lineHeight: 1.15,
              maxWidth: "28ch",
            }}
          >
            Creative direction &amp; production for artists in motion.
          </p>
          <p className="meta" style={{ marginTop: 18 }}>
            Built 2026 — Index V1
          </p>
        </div>
        <div className="col">
          <h6>Contact</h6>
          <a href="mailto:studio@archangel.example">studio@archangel.example</a>
          <a href="tel:">+1 (000) 000-0000</a>
          <p className="meta" style={{ marginTop: 10 }}>
            NYC / LA / EU
          </p>
        </div>
        <div className="col">
          <h6>Channels</h6>
          <a href="#">Instagram / @archangel.studio</a>
          <a href="#">Vimeo / archangel</a>
          <a href="#">Are.na / archangel</a>
        </div>
        <div className="col" style={{ textAlign: "right" }}></div>
      </footer>
    </div>
  );
}
