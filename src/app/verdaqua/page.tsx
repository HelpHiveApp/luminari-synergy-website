import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import styles from "./technology.module.css";

export const metadata: Metadata = {
  title: "Verdaqua | Seed soaking before sowing",
  description: "Verdaqua is Luminari Synergy’s agricultural brand. Explore plasma-activated water for seed soaking, our crop trials, and discuss Verdaqua for your crop.",
};

export default function Verdaqua() {
  return (
    <>
      <article className="product-page">
        <Hero
          id="verdaqua-title"
          eyebrow="Verdaqua · Commercially available"
          title={<>Better starts<br /> for growers.</>}
          description="Verdaqua is Luminari Synergy’s unique seed health brand. We work with growers to study how soaking seeds before sowing affects germination and early growth. We provide optimal nutritional solutions to improve seed health and early growth."
          action={{ label: "Discuss Verdaqua for your crop", href: "/contact" }}
          image={{
            src: "/images/radish-microgreens-violet-droplet.png",
            alt: "Radish microgreens with dew on the foreground leaves and a droplet hanging beneath a leaf in violet light.",
            width: 1672,
            height: 941,
            caption: "Illustrative radish microgreens · Not a Verdaqua trial",
          }}
        />
        <section className="work-section" aria-labelledby="seed-soaking-title">
          <p className="section-label">Before sowing</p>
          <div>
            <h2 id="seed-soaking-title">Seed soaking with Verdaqua</h2>
            <div className="product-prose">
              <p>In trials with mustard, beetroot and radish, we explored how Verdaqua fits into growers’ existing seed preparation routines.</p>
              <p>Verdaqua is our proprietary plant health and growth enhancer, tailored to the specific needs of individual crops. Designed to support seed health, germination and early-stage growth, it is applied before sowing. Seeds are soaked in Verdaqua for a recommended period, then drained and sown into the grower’s usual growing medium.</p>
              <Link className="text-link" href="/verdaqua/research#crop-trials">Explore the crop trials</Link>
            </div>
          </div>
        </section>
      </article>
      <section className={styles.section} id="technology" aria-labelledby="technology-title" tabIndex={-1}>
        <div className={`container ${styles.layout}`}>
          <figure className={styles.photo}>
            <Image
              src="/images/plasma-water-radish-germination-illustration.png"
              alt="Illustration of a water vessel under a violet plasma discharge and a dish containing germinating radish seeds."
              width={1672}
              height={941}
              sizes="(max-width: 900px) 100vw, (min-width: 1600px) 634px, 41vw"
              loading="lazy"
            />
            <figcaption>Illustration of treatment and seed germination.</figcaption>
          </figure>
          <div className={styles.explanation}>
            <div className={styles.heading}>
              <p className={styles.label}>Our technology</p>
              <h2 id="technology-title">Verdaqua. Where healthy growth begins.</h2>
              {/* <p>A water treatment process, followed by a practical step before sowing.</p> */}
            </div>
            <ol className={styles.process}>
              <li>
                <span className={styles.number} aria-hidden="true">01</span>
                <h3>Seed Activation</h3>
                <p>We use our proprietary treatment process to create the foundation of Verdaqua, designed to support seed health and germination. Our Verdaqua formulations are developed to promote healthier plant development.</p>
              </li>
              <li>
                <span className={styles.number} aria-hidden="true">02</span>
                <h3>Crop-Specific Optimization</h3>
                <p>We tailor Verdaqua formulations and treatment protocols to the unique biochemical composition, morphology, and seed coat characteristics of each crop. This targeted approach is designed to stimulate beneficial biological signaling pathways, supporting healthy germination and early plant development.</p>
              </li>
              <li>
                <span className={styles.number} aria-hidden="true">03</span>
                <h3>Developed with Growers</h3>
                <p>We collaborate with indoor and outdoor growers to develop practical solutions for their seed-to-seedling challenges. Our work with microgreen growers has helped improve production efficiency under real-world growing conditions. Growers have reported healthier seedlings and easier cultivation, with yield increases of up to 31%.</p>
              </li>
            </ol>
            <Link className={`text-link ${styles.research}`} href="/verdaqua/research">Explore our crop research</Link>
          </div>
        </div>
      </section>
    </>
  );
}
