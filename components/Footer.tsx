import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-col">
            <div className="wordmark">
              Atelier <em>Lillian</em>
            </div>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link href="/concept">Concept &amp; Story</Link></li>
              <li><Link href="/architecture">Architecture</Link></li>
              <li><Link href="/cuisine">Cuisine</Link></li>
              <li><Link href="/experience">Guest Experience</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Ecosystem</h4>
            <ul>
              <li><Link href="/vision#institute">Research Institute</Link></li>
              <li><Link href="/vision#archive">Spice Archive</Link></li>
              <li><Link href="/vision#garden">Botanical Garden</Link></li>
              <li><Link href="/vision#academy">Culinary Academy</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:reservations@atelierlillian.com">Reservations</a></li>
              <li><a href="mailto:press@atelierlillian.com">Press</a></li>
            </ul>
          </div>
        </div>
        <div className="rule" style={{ marginBottom: 32 }}></div>
        <div className="footer-bottom">
          <span>© 2026 Atelier Lillian.</span>
          <span>Carved beneath the forest.</span>
        </div>
      </div>
    </footer>
  );
}
