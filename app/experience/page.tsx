import Reveal from '@/components/Reveal';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export const metadata = {
  title: 'Guest Experience — Atelier Lillian',
};

interface JourneyStep {
  depth: string;
  stage: string;
  title: string;
  body: string;
  filename: string;
  src?: string;
}

const steps: JourneyStep[] = [
  {
    depth: '−2m',
    stage: 'Threshold',
    title: 'Entrance Pavilion',
    body: 'Coats are taken in near-silence. A single glass of fermented tea marks the last moment above ground before the descent begins. This is the only room where a phone signal still reaches.',
    filename: 'experience-pavilion.jpg',
    src: '/images/experience-pavilion.jpg',
  },
  {
    depth: '−9m',
    stage: 'Passage',
    title: 'Botanical Corridor',
    body: 'A living wall of moss and fern lines a narrowing basalt hallway, lit only from above. The air cools noticeably here — guests are given a soft wrap, not as ceremony, but necessity.',
    filename: 'experience-corridor.jpg',
    src: '/images/experience-corridor.jpg',
  },
  {
    depth: '−14m',
    stage: 'Archive',
    title: 'Spice Library',
    body: 'Guests are invited to open drawers of cultivars gathered over a decade of field research, some already extinct in the wild. A brief pause here, guided by a member of the kitchen, sets the tone for what follows.',
    filename: 'experience-spice-library.jpg',
    src: '/images/experience-spice-library.jpg',
  },
  {
    depth: '−21m',
    stage: 'Arrival',
    title: 'Main Dining Hall',
    body: 'Twelve tables sit beside the reflective water table, beneath a single shaft of engineered daylight. Service here runs roughly four hours, paced to the rhythm of the kitchen rather than the clock.',
    filename: 'experience-main-hall.jpg',
    src: '/images/experience-main-hall.jpg',
  },
];

export default function ExperiencePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Guest Experience</span>
          <h1>
            The descent <em>is</em> the meal.
          </h1>
          <p>
            Four rooms, each cooler and quieter than the last, lead a guest
            from daylight into the main hall. No part of this sequence is
            rushed.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="journey">
            {steps.map((step, i) => (
              <Reveal
                key={step.title}
                className="journey-step"
                style={i === 0 ? { borderTop: '1px solid rgba(228,220,203,0.1)' } : undefined}
              >
                <div className="journey-depth">
                  {step.depth}
                  <span>{step.stage}</span>
                </div>
                <div className="journey-text">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <ImagePlaceholder
                  label={`${step.title}, ${step.depth}`}
                  filename={step.filename}
                  src={step.src}
                  alt={`${step.title} — Atelier Lillian`}
                  aspect="16 / 10"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="architecture-bg">
        <div className="container">
          <Reveal className="section-label-row">
            <h2>What to expect.</h2>
            <p style={{ maxWidth: 360, color: 'var(--travertine-dim)', fontSize: '0.95rem' }}>
              Practical notes for guests arriving for the first time.
            </p>
          </Reveal>

          <Reveal className="pillars">
            <div className="pillar">
              <span className="eyebrow">Arrival</span>
              <h3>Twenty minutes early</h3>
              <p>
                The descent itself is part of the evening — arriving early
                allows time to move through the corridor and library at an
                unhurried pace before the first course.
              </p>
            </div>
            <div className="pillar">
              <span className="eyebrow">Attire</span>
              <h3>Warm layers, quiet fabric</h3>
              <p>
                The dining hall sits at a constant 16°C. A light wrap is
                provided, but guests are welcome to dress for genuine cool
                underground air.
              </p>
            </div>
            <div className="pillar">
              <span className="eyebrow">Pace</span>
              <h3>No fixed end time</h3>
              <p>
                A full seating runs approximately four hours, paced by the
                kitchen rather than the clock. There is only one seating a
                night.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
