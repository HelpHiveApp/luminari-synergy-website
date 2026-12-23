import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./verdaqua-what.module.css";

export const metadata: Metadata = {
  title: { absolute: "Luminari Synergy | Home" },
  description: "Homepage",
};

export default function Home() {
  return (
    <>
      <section className="plasma-hero" aria-labelledby="home-title">
        <Image
          className="plasma-art"
          src="/images/germinating-radish-seed-violet-reflection.png"
          alt=""
          fill
          sizes="(max-width: 900px) max(100vw, 178svh), 100vw"
          preload
        />
        <div className="container plasma-copy">
          <h1 id="home-title">For this harvest,<br /> and the next.</h1>
          <p>At Luminari Synergy, we develop technology for sustainable agriculture<br /> and environmental rehabilitation.</p>
          <Link className="button hero-button" href="/verdaqua#technology">How Verdaqua works</Link>
        </div>
        <div className="container hero-brand-links" id="brands">
          <Link className="brand-link" href="/verdaqua">
            <span>Verdaqua</span>
            <span>Plant Health & Growth Enhancer · Commercially available</span>
          </Link>
          <Link className="brand-link" href="#regreen">
            <span>ReGreen</span>
            <span>Land rehabilitation · In development</span>
          </Link>
        </div>
      </section>
      <section className={`${styles.section} agriculture-section`} id="verdaqua" aria-labelledby="verdaqua-heading">
        <figure className={styles.photo}>
          <Image
            src="/images/grower-seedlings-trays.jpg"
            alt="A grower’s hands tending leafy seedlings in black nursery trays."
            fill
            sizes="(max-width: 900px) 100vw, 70vw"
          />
          <figcaption className={styles.caption}>Illustrative nursery photography · Not a Verdaqua trial</figcaption>
        </figure>
        <div className={`container ${styles.content}`}>
          <div className={`feature-copy ${styles.copy}`}>
            <p className="section-label">Verdaqua · Commercially available</p>
            <h2 id="verdaqua-heading">A healthy start for seeds with Verdaqua.</h2>
            <p>Verdaqua is our proprietary seed-soaking formulation designed for effective seed preperation before sowing and improved seed health. Growers use it before sowing to lay the foundation for healthier plants. </p>
              {/* Our agricultural brand focuses on the start of a crop. Verdaqua is our proprietary seed-soaking formulation, used to improve plant health and enhance growth. Growers use it before sowing to support seed health and early growth. */}
            {/* <p>Soak the seeds at the preparation stage, then drain and sow them into your usual growing medium. The crop and growing setup guide the conversation.</p> */}
            <div className="section-actions">
              <Link className="button" href="/verdaqua">Explore Verdaqua</Link>
              <Link className="text-link" href="/contact?interest=verdaqua">Discuss a grower trial</Link>
            </div>
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.mirrored}`} id="regreen" aria-labelledby="regreen-heading" tabIndex={-1}>
        <figure className={styles.photo}>
          <Image
            src="/images/quarry-landscape.jpg"
            alt="An aerial view of exposed quarry terraces bordered by woodland and vegetation."
            fill
            sizes="(max-width: 900px) 100vw, 70vw"
          />
          <figcaption className={styles.caption}>Illustrative landscape · Not a ReGreen project</figcaption>
        </figure>
        <div className={`container ${styles.content}`}>
          <div className={`feature-copy ${styles.copy}`}>
            <p className="section-label">ReGreen · In development</p>
            <h2 id="regreen-heading">Revegetation, starting<br />with research.</h2>
            <p>With ReGreen, we’re exploring how reducing soil acidity could help vegetation take root on disturbed land, including former mining sites.</p>
            <div className="section-actions">
              <Link className="button" href="/contact?interest=regreen">Discuss a research partnership</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
