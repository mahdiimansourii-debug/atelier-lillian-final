import Reveal from '@/components/Reveal';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export const metadata = {
  title: 'Cuisine — Atelier Lillian',
};

export default function CuisinePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Cuisine</span>
          <h1>
            Modern <em>Botanical</em> Gastronomy.
          </h1>
          <p>
            Fermentation as memory-keeping. The spice archive as a working
            library. A menu that changes with the season above ground, in a
            room that never does.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cuisine-grid">
            <Reveal>
              <div className="concept-intro" style={{ marginBottom: 0 }}>
                <p>
                  The kitchen at Atelier Lillian does not chase novelty. It
                  chases continuity — the idea that a fermentation started
                  a decade ago, or a cultivar rescued from a single dying
                  farm, carries more flavor information than anything that
                  can be invented fresh tonight.
                </p>
                <p>
                  Every tasting menu is built around three questions: what is
                  in season on the forest floor above us, what has finished
                  fermenting in the cellar this week, and what does the spice
                  archive have to say about how this ingredient was once
                  prepared, before it was forgotten.
                </p>
              </div>
              <div className="cuisine-tags">
                <span className="tag">Fermentation</span>
                <span className="tag">Spice Research</span>
                <span className="tag">Sensory Design</span>
                <span className="tag">Seasonal Only</span>
                <span className="tag">Zero Surface Transport</span>
              </div>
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
                <span className="course-num">IV</span>
                <span className="course-name">Archive pepper, embered onion</span>
                <span className="course-tag">Spice</span>
              </div>
              <div className="course-row">
                <span className="course-num">V</span>
                <span className="course-name">Bone broth, forest floor</span>
                <span className="course-tag">Memory</span>
              </div>
              <div className="course-row">
                <span className="course-num">VI</span>
                <span className="course-name">Aquifer trout roe, water bread</span>
                <span className="course-tag">Mineral</span>
              </div>
              <div className="course-row">
                <span className="course-num">VII</span>
                <span className="course-name">Root cellar, five-year vinegar</span>
                <span className="course-tag">Fermented</span>
              </div>
              <div className="course-row">
                <span className="course-num">⋯</span>
                <span className="course-name">Seven courses further, unannounced</span>
                <span className="course-tag">Seasonal</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="architecture-bg">
        <div className="container">
          <Reveal className="section-label-row">
            <h2>How a course is built.</h2>
            <p style={{ maxWidth: 360, color: 'var(--travertine-dim)', fontSize: '0.95rem' }}>
              Three working principles behind every plate that leaves the
              kitchen.
            </p>
          </Reveal>

          <div className="process-row">
            <Reveal>
              <ImagePlaceholder
                label="Fermentation cellar — koji and vinegar barrels"
                filename="cuisine-fermentation-cellar.jpg"
                src="/images/cuisine-fermentation-cellar.jpg"
                alt="Fermentation cellar — Atelier Lillian"
                aspect="4 / 3"
              />
            </Reveal>
            <Reveal>
              <span className="eyebrow">Fermentation</span>
              <h3 style={{ marginTop: 16, fontSize: '1.5rem' }}>
                Time as an ingredient
              </h3>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 14 }}>
                The cellar runs fermentations on cycles measured in years,
                not days. A koji started the year the atelier opened is only
                now reaching the flavor the kitchen was waiting for.
              </p>
            </Reveal>
          </div>

          <div className="process-row reverse">
            <Reveal>
              <ImagePlaceholder
                label="Spice library — archive drawers, field labels"
                filename="cuisine-spice-library.jpg"
                src="/images/experience-spice-library.jpg"
                alt="Spice library archive — Atelier Lillian"
                aspect="4 / 3"
              />
            </Reveal>
            <Reveal>
              <span className="eyebrow">Spice Research</span>
              <h3 style={{ marginTop: 16, fontSize: '1.5rem' }}>
                Cooking from the archive
              </h3>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 14 }}>
                Before a new course is developed, the kitchen consults the
                spice library&apos;s field notes — often the only surviving
                record of how a cultivar was historically prepared.
              </p>
            </Reveal>
          </div>

          <div className="process-row">
            <Reveal>
              <ImagePlaceholder
                label="Sensory design — table setting, low light"
                filename="cuisine-sensory-design.jpg"
                src="/images/cuisine-sensory-design.jpg"
                alt="A plated tasting course — Atelier Lillian"
                aspect="4 / 3"
              />
            </Reveal>
            <Reveal>
              <span className="eyebrow">Sensory Design</span>
              <h3 style={{ marginTop: 16, fontSize: '1.5rem' }}>
                Plated for the dark
              </h3>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 14 }}>
                Dishes are tasted and finished under the atelier&apos;s actual
                low light, not a test kitchen&apos;s — texture and aroma are
                weighted more heavily than visual plating, since a guest will
                often taste a course before fully seeing it.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
