import { portfolio } from "@/content/portfolio";
import { Eyebrow, Icon } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="section section-anchor about-section" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <Eyebrow>01 / A LITTLE ABOUT ME</Eyebrow>
            <h2 id="about-title">Behind the numbers,<br /><em>a sense of purpose.</em></h2>
            <div className="about-signature" aria-hidden="true">Resya Z. Yulian<span>THOUGHTFUL WORK. MEANINGFUL CONTRIBUTION.</span></div>
          </Reveal>
          <Reveal className="about-copy" delay={0.08}>
            {portfolio.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </Reveal>
        </div>
        <div className="highlight-grid">
          {portfolio.highlights.map((highlight, index) => (
            <Reveal key={highlight.title} delay={index * 0.06}>
              <div className="highlight-card"><Icon name={highlight.icon} size={25} /><h3>{highlight.title}</h3><p>{highlight.caption}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
