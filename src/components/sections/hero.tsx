import Image from "next/image";
import { ArrowDown, ArrowDownRight, ArrowRight, Download, Sparkles } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { Eyebrow, LinkedInLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section id="home" className="hero section-anchor" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="container">
        <div className="hero-grid">
          <Reveal className="hero-copy">
            <Eyebrow>FINANCE. ACCOUNTING. AUDITING.</Eyebrow>
            <h1 id="hero-title">Resya Zahrani<br /><span>Yulian<span className="hero-period">.</span></span></h1>
            <p className="hero-role">{portfolio.title}<span>Accounts Receivable <i aria-hidden="true">·</i> Auditing</span></p>
            <p className="hero-tagline">{portfolio.tagline}</p>
            <p className="hero-description">{portfolio.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">View My Experience<ArrowRight size={17} aria-hidden="true" /></a>
              {portfolio.cv && <a className="button button-outline" href={portfolio.cv.href} download={portfolio.cv.filename}>Download CV<Download size={17} aria-hidden="true" /></a>}
              <LinkedInLink href={portfolio.linkedin} />
            </div>
            <a className="hero-explore" href="#about"><span><ArrowDown size={15} aria-hidden="true" /></span>THE PERSON BEHIND THE NUMBERS</a>
          </Reveal>
          <Reveal className="hero-visual" delay={0.12}>
            <div className="portrait-corner" aria-hidden="true"><Sparkles size={32} strokeWidth={1} /></div>
            <div className={`portrait-frame${portfolio.portrait ? " has-portrait" : ""}`}>
              <Image
                src={portfolio.portrait?.src ?? "/images/portrait-placeholder.svg"}
                alt={portfolio.portrait?.alt ?? "An abstract professional portrait illustration, awaiting Resya’s photograph"}
                fill
                preload
                sizes="(max-width: 699px) 77vw, (max-width: 899px) 38vw, (max-width: 1199px) 42vw, 480px"
                className="portrait-image"
              />
              <div className="portrait-topline"><span>PERSONAL PORTFOLIO</span><span>RZY / 01</span></div>
              {!portfolio.portrait && <span className="portrait-placeholder-label">PORTRAIT PLACEHOLDER</span>}
            </div>
            <div className="portrait-note">
              <div className="portrait-note-icon"><ArrowDownRight size={24} strokeWidth={1.4} aria-hidden="true" /></div>
              <div><span>A CONSIDERED APPROACH</span><p>Precision in every detail.</p></div>
            </div>
            <p className="portrait-side-label" aria-hidden="true">ROOTED IN INTEGRITY · DRIVEN BY PURPOSE</p>
          </Reveal>
        </div>
        <div className="hero-foundation" aria-label="Professional focus">
          <p>A thoughtful approach.<br /><strong>A strong financial foundation.</strong></p>
          <div><span>01</span>Financial clarity</div>
          <div><span>02</span>Professional integrity</div>
          <div><span>03</span>Continuous growth</div>
        </div>
      </div>
    </section>
  );
}
