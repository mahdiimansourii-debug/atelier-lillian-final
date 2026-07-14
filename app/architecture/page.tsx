import Reveal from '@/components/Reveal';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export const metadata = {
  title: 'Architecture — Atelier Lillian',
};

export default function ArchitecturePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Architecture</span>
          <h1>
            Built from the mountain&apos;s <em>own body.</em>
          </h1>
          <p>
            Every wall was cut, not built — a single continuous excavation
            into volcanic rock, lit only where the rock allows it.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="arch-grid">
            <Reveal className="strata">
              <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="skylight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e4dccb" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#e4dccb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="400" height="500" fill="#1c1b1a" />
                <path d="M0 60 L400 90 L400 160 L0 140 Z" fill="#242220" />
                <path d="M0 140 L400 160 L400 250 L0 240 Z" fill="#1c1b1a" />
                <path d="M0 240 L400 250 L400 340 L0 340 Z" fill="#20201e" />
                <path d="M0 340 L400 340 L400 420 L0 430 Z" fill="#171614" />
                <path d="M0 430 L400 420 L400 500 L0 500 Z" fill="#0f0e0d" />
                <rect x="192" y="0" width="16" height="70" fill="url(#skylight)" />
                <circle cx="200" cy="200" r="3" fill="#c7a468" opacity="0.8" />
                <circle cx="150" cy="300" r="2" fill="#4b5d45" opacity="0.7" />
                <circle cx="260" cy="380" r="2.4" fill="#9c7a45" opacity="0.6" />
                <line x1="0" y1="140" x2="400" y2="160" stroke="#9c7a45" strokeWidth="0.5" opacity="0.3" />
                <line x1="0" y1="340" x2="400" y2="340" stroke="#9c7a45" strokeWidth="0.5" opacity="0.3" />
              </svg>
            </Reveal>

            <Reveal className="arch-list">
              <div className="arch-row">
                <span className="arch-depth">−2m</span>
                <div>
                  <h3>Entrance Pavilion</h3>
                  <p>
                    A single skylight marks the threshold — the last daylight
                    a guest will see until dessert. The pavilion is the only
                    room at ambient temperature, a deliberate airlock between
                    the forest above and the silence below.
                  </p>
                </div>
              </div>
              <div className="arch-row">
                <span className="arch-depth">−9m</span>
                <div>
                  <h3>Basalt Vaulting</h3>
                  <p>
                    Load-bearing volcanic rock, left rough where it was cut,
                    polished only where a hand might rest. The vault profile
                    was modeled to carry sound downward and away from the
                    dining floor rather than let it gather.
                  </p>
                </div>
              </div>
              <div className="arch-row">
                <span className="arch-depth">−14m</span>
                <div>
                  <h3>Bronze Joinery</h3>
                  <p>
                    Every seam between stone and wood is finished in bronze —
                    the only metal warm enough for this depth, and the only
                    one that will oxidize gracefully rather than corrode
                    against the moisture in the rock.
                  </p>
                </div>
              </div>
              <div className="arch-row">
                <span className="arch-depth">−21m</span>
                <div>
                  <h3>The Water Table</h3>
                  <p>
                    A still reflective pool runs beneath the main hall, drawn
                    from the same aquifer that feeds the forest above. Its
                    surface is undisturbed by mechanical ventilation — air
                    moves through the space by convection alone.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="architecture-bg">
        <div className="container">
          <Reveal className="section-label-row">
            <h2>The Earth-as-thermal-envelope.</h2>
            <p style={{ maxWidth: 380, color: 'var(--travertine-dim)', fontSize: '0.95rem' }}>
              The founding engineering principle behind Atelier Lillian —
              and every structure planned after it.
            </p>
          </Reveal>

          <Reveal className="process-row" style={{ borderTop: 'none', paddingTop: 0 }}>
            <ImagePlaceholder
              label="Cross-section diagram — thermal mass & convection paths"
              filename="architecture-thermal-diagram.jpg"
              src="/images/architecture-thermal-diagram.jpg"
              alt="Thermal envelope cross-section diagram — Atelier Lillian"
              aspect="4 / 3"
            />
            <div>
              <p style={{ color: 'var(--travertine-dim)' }}>
                At twenty-one meters below the forest floor, basalt holds a
                near-constant 14°C year-round, regardless of surface
                temperature extremes above. Rather than cooling the room
                mechanically, the architecture simply borrows this mass:
                thick rock walls absorb heat during service and release it
                slowly overnight, when the atelier is closed and the
                corridors are left to breathe through passive vents disguised
                as skylights.
              </p>
              <p style={{ color: 'var(--travertine-dim)', marginTop: 18 }}>
                The result uses a fraction of the energy a surface-level dining
                room of this size would require — and the quiet that comes
                with it was, frankly, the more surprising discovery.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal className="section-label-row">
            <h2>Material palette.</h2>
            <p style={{ maxWidth: 360, color: 'var(--travertine-dim)', fontSize: '0.95rem' }}>
              Four materials, chosen for what they were before they arrived
              here.
            </p>
          </Reveal>

          <Reveal className="material-grid">
            <div className="material-card">
              <div
                className="ph-swatch"
                style={{ background: 'var(--basalt-700)' }}
              ></div>
              <h4>Basalt</h4>
              <p>
                Excavated on-site from the same volcanic flow that shaped
                the forest floor above.
              </p>
            </div>
            <div className="material-card">
              <div
                className="ph-swatch"
                style={{ background: 'var(--oak-600)' }}
              ></div>
              <h4>Smoked Oak</h4>
              <p>
                Reclaimed from wind-felled trees in the same forest,
                slow-smoked over its own offcuts.
              </p>
            </div>
            <div className="material-card">
              <div
                className="ph-swatch"
                style={{ background: 'var(--bronze-500)' }}
              ></div>
              <h4>Bronze</h4>
              <p>
                Cast in small batches for every joint, rail, and fixture in
                the atelier.
              </p>
            </div>
            <div className="material-card">
              <div
                className="ph-swatch"
                style={{ background: 'var(--moss-600)' }}
              ></div>
              <h4>Moss &amp; Water</h4>
              <p>
                Living wall systems and a still aquifer pool that regulate
                humidity without machinery.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
