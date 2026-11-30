import type { Metadata } from "next";
import Image from "next/image";
import { careerGoal, longBio, shortBio } from "../content";

export const metadata: Metadata = {
  title: "About",
  description: "Biography and musical training of Jackson Porter, classical pianist and trumpeter at Clemson University.",
};

export default function AboutPage() {
  return (
    <div className="shell interior">
      <header className="page-heading">
        <p className="eyebrow">Biography</p>
        <h1>About Jackson</h1>
      </header>

      <div className="about-layout">
        <figure className="portrait">
          <span aria-hidden="true">Portrait</span>
          <Image
            src="https://placehold.co/720x900/e8e3da/5b5347/png?text=Portrait"
            alt="Portrait placeholder for Jackson Porter"
            fill
            unoptimized
            sizes="(max-width: 760px) 100vw, 34vw"
          />
        </figure>
        <div>
          <section className="bio-section" aria-labelledby="short-bio-heading">
            <h2 id="short-bio-heading">Short biography</h2>
            <p className="lede">{shortBio}</p>
          </section>
          <section className="bio-section" aria-labelledby="long-bio-heading">
            <h2 id="long-bio-heading">Full biography</h2>
            {longBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section className="career-goal" aria-labelledby="career-heading">
            <h2 className="eyebrow" id="career-heading">Career goal</h2>
            <p>{careerGoal}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
