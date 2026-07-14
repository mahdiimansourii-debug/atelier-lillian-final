import Reveal from '@/components/Reveal';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export const metadata = {
  title: 'Concept & Story — Atelier Lillian',
};

export default function ConceptPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Concept &amp; Story</span>
          <h1>
            The Living <em>Culinary Atelier.</em>
          </h1>
          <p>
            A response to a warming world — where the earth itself becomes
            the thermal envelope that keeps a room cool, quiet, and honest.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="concept-intro">
            <p>
              Atelier Lillian is not a restaurant in the ordinary sense. It
              began as a question, posed by its founders in the summer the
              regional water table dropped for the third consecutive year:
              what does hospitality look like once the surface of the earth
              can no longer be trusted to stay temperate?
            </p>
            <p>
              The answer was to stop building on top of the landscape and
              start building inside it. Fourteen meters of volcanic rock
              provide a constant, unforced coolness that no mechanical system
              could replicate at this scale, or with this silence. The
              restaurant does not fight the climate above ground. It simply
              steps beneath it.
            </p>
            <p>
              Every material inside was chosen for what it remembers: the
              basalt for the fire that made it, the oak for the tree that
              gave it, the water for the mountain it fell through on its way
              here. To eat at Atelier Lillian is to eat inside that memory —
              which is also why the kitchen treats fermentation, preservation,
              and seed-keeping as central acts, not garnishes.
            </p>
          </Reveal>

          <Reveal>
            <ImagePlaceholder
              label="Founders' first excavation sketch, basalt core sample"
              filename="concept-founding-sketch.jpg"
              src="/images/concept-founding-sketch.jpg"
              alt="Founding architectural sketch and basalt core sample"
              aspect="21 / 9"
            />
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal className="section-label-row">
            <h2>Three pillars, one room.</h2>
            <p style={{ maxWidth: 360, color: 'var(--travertine-dim)', fontSize: '0.95rem' }}>
              Every decision at Atelier Lillian is tested against these
              three measures before it is allowed near a guest.
            </p>
          </Reveal>

          <Reveal className="pillars">
            <div className="pillar">
              <span className="eyebrow">01 — Science</span>
              <h3>The measured room</h3>
              <p>
                Fermentation cellars, thermal modeling, and thirty years of
                regional climate data shape every degree of this dining
                room. The temperature, humidity, and even the acoustic decay
                time of each space were engineered before a single chair was
                placed. Nothing here is accidental — least of all the
                silence.
              </p>
            </div>
            <div className="pillar">
              <span className="eyebrow">02 — Nature</span>
              <h3>The lent material</h3>
              <p>
                Basalt, oak, water, and moss are not decoration. They are
                borrowed from the mountain above and will, one day, be
                returned to it. The botanical corridor is planted with
                species native to the forest floor directly overhead — a
                literal, physical link between what grows above and what is
                served below.
              </p>
            </div>
            <div className="pillar">
              <span className="eyebrow">03 — Memory</span>
              <h3>The kept taste</h3>
              <p>
                Our spice archive holds cultivars already disappearing
                elsewhere — heirloom peppercorns, forgotten root spices,
                fermentation cultures passed down through single families.
                Each tasting menu is, in part, an act of preservation:
                a taste kept alive by being served.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="architecture-bg">
        <div className="container">
          <div className="process-row">
            <Reveal>
              <span className="eyebrow">The Name</span>
              <h2 style={{ marginTop: 20, fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                Who was Lillian?
              </h2>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 20 }}>
                Lillian was the botanist whose field notes, gathered over
                four decades in this forest, form the founding volume of our
                spice archive. She never saw the atelier built. Her journals
                did — pressed leaves, sketched root systems, and a single
                recurring note in the margins: <em>the ground remembers what
                the air forgets.</em> The atelier takes its name, and its
                founding principle, from that line.
              </p>
            </Reveal>
            <Reveal>
              <ImagePlaceholder
                label="Archival portrait or field journal — Lillian's notes"
                filename="concept-lillian-archive.jpg"
                src="/images/concept-lillian-archive.jpg"
                alt="Lillian's field journal — Atelier Lillian"
                aspect="4 / 3"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
