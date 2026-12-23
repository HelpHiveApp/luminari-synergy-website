import Link from "next/link";
import { Brand } from "@/components/brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Advancing sustainable agriculture<br />and environmental rehabilitation.</p>
          <address className="footer-address">
            <span className="footer-company">Luminari Synergy Pvt. Ltd.</span><br />
            79B, Paduthodu, Puramattom Village,<br />
            Pathanamthitta – 689544,<br />
            Kerala, India
          </address>
        </div>
        <nav aria-label="Brands">
          <p>Our brands</p>
          <Link href="/verdaqua">Verdaqua</Link>
          <Link href="/#regreen">ReGreen</Link>
        </nav>
        <nav aria-label="Company">
          <p>Luminari Synergy</p>
          <Link href="/verdaqua#technology">Verdaqua technology</Link>
          <Link href="/verdaqua/research">Verdaqua research</Link>
          <Link href="/about">Company</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Luminari Synergy</p>
        <p>From lab to field.</p>
      </div>
    </footer>
  );
}
