import { ArrowUpRight, BookOpen, ChevronDown } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function Publications() {
  const publications = portfolio.publications.filter((publication) => publication.verified);
  return (
    <section id="publications" className="section section-anchor publications-section" aria-label="Research and publications" tabIndex={-1}>
      <div className="container">
        <Reveal><SectionHeading eyebrow="06 / RESEARCH & PUBLICATIONS" title="Curiosity, translated" accent="into insight." description="Exploring the relationship between financial decisions and the value they create." /></Reveal>
        {publications.map((publication) => (
          <Reveal key={publication.id}>
            <article className="publication-card">
              <div className="journal-art" aria-hidden="true">
                <div className="journal-art-top"><BookOpen size={21} strokeWidth={1.2} /><span>RESEARCH NOTES / 2025</span></div>
                <span className="journal-art-line" />
                <p>Beyond<br />the <em>balance</em><br />sheet.</p>
                <div className="journal-orbits"><span /><span /><span /><i /></div>
                <div className="journal-art-bottom"><span>ACCOUNTING &<br />FINANCIAL MANAGEMENT</span><ArrowUpRight size={28} strokeWidth={1} /></div>
              </div>
              <div className="publication-content">
                <div className="publication-meta"><span className="research-label"><span />ACADEMIC RESEARCH</span><time dateTime={publication.published}>{publication.displayDate}</time></div>
                <h3>{publication.topic}</h3>
                <p className="publication-description">{publication.description}</p>
                <div className="publication-citation"><BookOpen size={18} aria-hidden="true" /><div><strong>{publication.journal}</strong><span>Vol. {publication.volume}, Issue {publication.issue} · pp. {publication.pages}</span></div></div>
                <p className="publication-authors">{publication.authors.join(" & ")}</p>
                <details className="research-details"><summary>Research details<ChevronDown size={16} aria-hidden="true" /></summary><div><h4>{publication.title}</h4><p>{publication.subtitle}</p><span>Title translated from Indonesian. DOI: {publication.doi}</span></div></details>
                <a className="text-link" href={publication.url} target="_blank" rel="noopener noreferrer" aria-label="Read publication on the journal website (opens in a new tab)">Read Publication<ArrowUpRight size={18} aria-hidden="true" /></a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
