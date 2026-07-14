import Reveal from '@/components/Reveal';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export const metadata = {
  title: 'Future Vision — Atelier Lillian',
};

export default function VisionPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Future Vision</span>
          <h1>
            Beyond <em>the table.</em>
          </h1>
          <p>
            Atelier Lillian is the first structure in a wider ecosystem
            devoted to the same three pillars: science, nature, and memory.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="vision-grid">
            <div className="vision-card">
              <span className="eyebrow">Institute</span>
              <div>
                <h3>Research Institute</h3>
                <p>Studying thermal-envelope architecture beyond gastronomy.</p>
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

          <div id="institute" className="vision-detail">
            <Reveal>
              <span className="eyebrow">01 — Research Institute</span>
              <h2 style={{ marginTop: 16, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                Where the architecture is studied, not just used.
              </h2>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 18 }}>
                The same thermal modeling that shaped the atelier&apos;s
                basalt vaulting is now shared with architects and climate
                engineers working on below-grade construction elsewhere.
                The institute publishes findings openly, on the premise that
                a cooling method this effective shouldn&apos;t stay
                proprietary.
              </p>
            </Reveal>
            <Reveal>
              <ImagePlaceholder
                label="Research Institute — modeling lab or workshop"
                filename="vision-institute.jpg"
                src="/images/vision-institute.jpg"
                alt="Research Institute workspace — Atelier Lillian"
                aspect="4 / 3"
              />
            </Reveal>
          </div>

          <div id="archive" className="vision-detail">
            <Reveal>
              <ImagePlaceholder
                label="Spice Archive — drawers, field specimens"
                filename="vision-archive.jpg"
                src="/images/vision-archive.jpg"
                alt="Spice Archive specimen drawer — Atelier Lillian"
                aspect="4 / 3"
              />
            </Reveal>
            <Reveal>
              <span className="eyebrow">02 — Spice Archive</span>
              <h2 style={{ marginTop: 16, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                A working library, not a museum case.
              </h2>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 18 }}>
                Every cultivar in the archive is grown, not just stored.
                Researchers and chefs may request access by appointment, and
                a rotating selection is cooked with each season — the
                archive&apos;s founding belief being that a spice is only
                truly preserved if someone still knows how to use it.
              </p>
            </Reveal>
          </div>

          <div id="garden" className="vision-detail">
            <Reveal>
              <span className="eyebrow">03 — Botanical Garden</span>
              <h2 style={{ marginTop: 16, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                The forest floor, as a larder.
              </h2>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 18 }}>
                The land directly above the atelier is cultivated under the
                same principles as the kitchen below — nothing is grown that
                cannot be traced back to the region&apos;s own historical
                planting records. Guided walks are offered seasonally, weather
                permitting.
              </p>
            </Reveal>
            <Reveal>
              <ImagePlaceholder
                label="Botanical Garden — forest floor cultivation"
                filename="vision-garden.jpg"
                src="/images/vision-garden.jpg"
                alt="Botanical Garden forest floor — Atelier Lillian"
                aspect="4 / 3"
              />
            </Reveal>
          </div>

          <div id="academy" className="vision-detail">
            <Reveal>
              <ImagePlaceholder
                label="Culinary Academy — teaching kitchen"
                filename="vision-academy.jpg"
                src="/images/vision-academy.jpg"
                alt="Culinary Academy teaching kitchen — Atelier Lillian"
                aspect="4 / 3"
              />
            </Reveal>
            <Reveal>
              <span className="eyebrow">04 — Culinary Academy</span>
              <h2 style={{ marginTop: 16, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                Six chefs a year, trained in full.
              </h2>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 18 }}>
                A small residential program teaches fermentation science,
                spice-archive research methods, and sensory-first plating —
                the same disciplines that built Atelier Lillian&apos;s own
                kitchen. Graduates are not required to stay, only to keep
                practicing what they learn.
              </p>
            </Reveal>
          </div>

          <div className="vision-detail" style={{ borderBottom: '1px solid rgba(228,220,203,0.1)' }}>
            <Reveal>
              <span className="eyebrow">05 — Publishing Platform</span>
              <h2 style={{ marginTop: 16, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                Field notes, released as a journal.
              </h2>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 18 }}>
                Seasonal essays, spice-archive research, and architectural
                findings are published quarterly — the same instinct that
                built the atelier&apos;s spice library, applied to its own
                written record. Lillian&apos;s original field notes anchor
                the first volume.
              </p>
            </Reveal>
            <Reveal>
              <ImagePlaceholder
                label="Publishing Platform — journal spread or print run"
                filename="vision-publishing.jpg"
                src="/images/vision-publishing.jpg"
                alt="Atelier Lillian journal spread"
                aspect="4 / 3"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
