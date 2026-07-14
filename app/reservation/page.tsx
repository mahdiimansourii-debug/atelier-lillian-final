import Reveal from '@/components/Reveal';
import ReservationForm from './ReservationForm';

export const metadata = {
  title: 'Reservation — Atelier Lillian',
};

export default function ReservationPage() {
  return (
    <section className="reservation" style={{ paddingTop: 180 }}>
      <div className="container">
        <span className="eyebrow">Reservation</span>
        <h2>
          Twelve tables.
          <br />
          One <em>seating</em> a night.
        </h2>
        <p>
          Atelier Lillian receives guests by request only. Seatings are
          released ninety days in advance and are typically reserved within
          the week. Submit a request below and our host team will confirm
          availability by email within 48 hours.
        </p>

        <Reveal>
          <ReservationForm />
        </Reveal>

        <Reveal className="res-details">
          <div className="res-detail">
            <span className="eyebrow">Seatings</span>
            <p>One nightly, Tuesday – Saturday</p>
          </div>
          <div className="res-detail">
            <span className="eyebrow">Duration</span>
            <p>Approximately four hours</p>
          </div>
          <div className="res-detail">
            <span className="eyebrow">Inquiries</span>
            <p>reservations@atelierlillian.com</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
