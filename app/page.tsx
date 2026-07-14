import Link from 'next/link';
import Reveal from '@/components/Reveal';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-shaft"></div>
        <div className="container" style={{ padding: 0 }}>
          <span className="eyebrow">A descent beneath the forest floor</span>
          <h1 style={{ marginTop: 28 }}>
            Where light
            <br />
            becomes <em>memory.</em>
          </h1>
          <p className="hero-sub">
            Carved into basalt beneath an ancient forest, Atelier Lillian is a
            study in silence — where science, nature, and memory are served in
            fourteen courses.
          </p>
          <div className="hero-ctas">
            <Link className="btn-primary" href="/reservation">
              Reserve a table
            </Link>
            <Link className="link-arrow" href="/concept">
              Begin the descent ↓
            </Link>
          </div>
        </div>
        <p className="hero-whisper">
          Above, the forest breathes.
          <br />
          Below, we listen.
        </p>
      </section>

      {/* CONCEPT TEASER */}
      <section>
        <div className="container">
          <Reveal className="concept-intro">
            <span className="eyebrow">Concept &amp; Story</span>
            <p style={{ marginTop: 20 }}>
              Atelier Lillian is not a restaurant in the ordinary sense. It is
              a living culinary atelier — a workshop of taste built in
              response to a warming world, where the earth itself becomes the
              thermal envelope that keeps a room cool, quiet, and honest.
            </p>
            <p>
              <Link className="link-arrow" href="/concept">
                Read the full story →
              </Link>
            </p>
          </Reveal>

          <Reveal className="pillars">
            <div className="pillar">
              <span className="eyebrow">01 — Science</span>
              <h3>The measured room</h3>
              <p>
                Fermentation cellars, thermal modeling, and thirty years of
                climate data shape every degree of this dining room.
              </p>
            </div>
            <div className="pillar">
              <span className="eyebrow">02 — Nature</span>
              <h3>The lent material</h3>
              <p>
                Basalt, oak, water, and moss are borrowed from the mountain
                above and will, one day, be returned to it.
              </p>
            </div>
            <div className="pillar">
              <span className="eyebrow">03 — Memory</span>
              <h3>The kept taste</h3>
              <p>
                Our spice archive holds cultivars already disappearing
                elsewhere. Each menu is, in part, an act of preservation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ARCHITECTURE TEASER */}
      <section className="architecture-bg">
        <div className="container">
          <div className="arch-grid">
            <Reveal>
              <ImagePlaceholder
                label="Architecture — basalt vaulting, main hall"
                filename="architecture-basalt-hall.jpg"
                src="/images/experience-main-hall.jpg"
                alt="Basalt-vaulted main dining hall — Atelier Lillian"
                aspect="4 / 5"
              />
            </Reveal>
            <Reveal>
              <span className="eyebrow">Architecture</span>
              <h2 style={{ marginTop: 20, fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
                Built from the mountain&apos;s own body.
              </h2>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 20, maxWidth: 460 }}>
                Every wall was cut, not built — a single continuous excavation
                into volcanic rock, lit only where the rock allows it, joined
                in bronze where stone meets wood.
              </p>
              <p style={{ marginTop: 28 }}>
                <Link className="link-arrow" href="/architecture">
                  Explore the architecture →
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CUISINE TEASER */}
      <section>
        <div className="container">
          <div className="cuisine-grid">
            <Reveal>
              <span className="eyebrow">Cuisine</span>
              <h2 style={{ marginTop: 20, fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
                Modern Botanical Gastronomy
              </h2>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 20 }}>
                Our kitchen treats fermentation as a form of memory-keeping
                and the spice archive as a working library.
              </p>
              <div className="cuisine-tags">
                <span className="tag">Fermentation</span>
                <span className="tag">Spice Research</span>
                <span className="tag">Seasonal Only</span>
              </div>
              <p style={{ marginTop: 28 }}>
                <Link className="link-arrow" href="/cuisine">
                  View the full philosophy →
                </Link>
              </p>
            </Reveal>
            <Reveal className="tasting-menu">
              <h3>The Fourteen — a tasting sequence</h3>
              <div className="course-row">
                <span className="course-num">I</span>
                <span className="course-name">Moss, salt, first frost</span>
                <span className="course-tag">Botanical</span>
              </div>
              <div className="course-row">
                <span className="course-num">II</span>
                <span className="course-name">Three-year koji, smoked oak</span>
                <span className="course-tag">Fermented</span>
              </div>
              <div className="course-row">
                <span className="course-num">III</span>
                <span className="course-name">River trout, basalt ash</span>
                <span className="course-tag">Mineral</span>
              </div>
              <div className="course-row">
                <span className="course-num">⋯</span>
                <span className="course-name">Eleven courses further, unannounced</span>
                <span className="course-tag">Seasonal</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXPERIENCE TEASER */}
      <section className="architecture-bg">
        <div className="container">
          <Reveal className="section-label-row">
            <h2>The descent is the meal.</h2>
            <p style={{ maxWidth: 360, color: 'var(--travertine-dim)', fontSize: '0.95rem' }}>
              Four rooms, each cooler and quieter than the last.
            </p>
          </Reveal>
          <Reveal className="journey-step" style={{ borderTop: '1px solid rgba(228,220,203,0.1)' }}>
            <div className="journey-depth">
              −2m<span>Threshold</span>
            </div>
            <div className="journey-text">
              <h3>Entrance Pavilion</h3>
              <p>Coats are taken in near-silence, marking the last daylight until dessert.</p>
              <p style={{ marginTop: 16 }}>
                <Link className="link-arrow" href="/experience">
                  Follow the full journey →
                </Link>
              </p>
            </div>
            <ImagePlaceholder
              label="Entrance Pavilion, skylight threshold"
              filename="experience-pavilion.jpg"
              src="/images/experience-pavilion.jpg"
              alt="Entrance Pavilion — Atelier Lillian"
              aspect="16 / 10"
            />
          </Reveal>
        </div>
      </section>

      {/* VISION TEASER */}
      <section>
        <div className="container">
          <Reveal className="section-label-row">
            <h2>Beyond the table.</h2>
            <p style={{ maxWidth: 360, color: 'var(--travertine-dim)', fontSize: '0.95rem' }}>
              The first structure in a wider ecosystem.
            </p>
          </Reveal>
          <Reveal className="vision-grid">
            <div className="vision-card">
              <span className="eyebrow">Institute</span>
              <div>
                <h3>Research Institute</h3>
                <p>Thermal-envelope architecture, studied beyond gastronomy.</p>
              </div>
            </div>
            <div className="vision-card">
              <span className="eyebrow">Archive</span>
              <div>
                <h3>Spice Archive</h3>
                <p>A living seed and cultivar bank, open by appointment.</p>
              </div>
            </div>
            <div className="vision-card">
              <span className="eyebrow">Garden</span>
              <div>
                <h3>Botanical Garden</h3>
                <p>The forest floor above, cultivated as its own larder.</p>
              </div>
            </div>
            <div className="vision-card">
              <span className="eyebrow">Academy</span>
              <div>
                <h3>Culinary Academy</h3>
                <p>A small cohort trained yearly in fermentation and design.</p>
              </div>
            </div>
            <div className="vision-card">
              <span className="eyebrow">Publishing</span>
              <div>
                <h3>Publishing Platform</h3>
                <p>Field notes and research, released as a journal.</p>
              </div>
            </div>
          </Reveal>
          <Reveal style={{ marginTop: 40, textAlign: 'center' }}>
            <Link className="link-arrow" href="/vision">
              Explore the full ecosystem →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section className="reservation">
        <div className="container">
          <span className="eyebrow">Reservation</span>
          <h2>
            Twelve tables.
            <br />
            One <em>seating</em> a night.
          </h2>
          <p>
            Atelier Lillian receives guests by request only. Seatings are
            released ninety days in advance.
          </p>
          <Link className="btn-primary" href="/reservation">
            Request a Seating
          </Link>
        </div>
      </section>
    </>
  );
}
