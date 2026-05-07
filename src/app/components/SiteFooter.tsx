import Link from "next/link";

type SiteFooterProps = {
  signedIn: boolean;
};

export default function SiteFooter({ signedIn }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer-ribbon" aria-hidden>
        <div className="site-footer-ribbon-track">
          <span>JP CAR RENTAL // RETRO MODERN BOOKING CLUB // SINCE 2012</span>
          <span>JP CAR RENTAL // RETRO MODERN BOOKING CLUB // SINCE 2012</span>
        </div>
      </div>
      <div className="site-footer-inner">
        <p className="site-footer-brand">JPR CONTROL ROOM</p>

        <div className="site-footer-grid">
          <div>
            <h2>Navigate</h2>
            <ul>
              <li>
                <Link href="/">Dashboard</Link>
              </li>
              <li>
                <Link href="/#fleet-grid">Fleet Matrix</Link>
              </li>
              <li>
                <Link href="/cars/civic-sport">Book</Link>
              </li>
              {signedIn ? (
                <li>
                  <Link href="/account">Account</Link>
                </li>
              ) : null}
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href="/terms">Terms</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
              <li>
                <a href="mailto:bookings@jpcarental.com">bookings@jpcarental.com</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Pickup lanes</h2>
            <ul>
              <li>JP Main Office</li>
              <li>Airport Terminal</li>
              <li>City Drop Point</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
