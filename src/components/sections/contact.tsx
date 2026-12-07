import { ArrowUpRight, Mail } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { Eyebrow, LinkedInIcon } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section id="contact" className="contact-section section-anchor" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
            <div className="contact-copy"><Eyebrow light>07 / THE NEXT CONVERSATION</Eyebrow><h2 id="contact-title">Let’s <em>Connect.</em></h2><p>{portfolio.contact.description}</p></div>
            <div className="contact-actions"><a className="button button-gold" href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn (opens in a new tab)"><LinkedInIcon size={18} />Connect on LinkedIn<ArrowUpRight size={19} aria-hidden="true" /></a>{portfolio.email && <a className="contact-email" href={`mailto:${portfolio.email}`}><Mail size={17} aria-hidden="true" />{portfolio.email}</a>}<span>GOOD CONNECTIONS START WITH A CONVERSATION.</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
