import Image from "next/image";
import { ArrowDownRight, BriefcaseBusiness, Plus } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section id="experience" className="section section-anchor experience-section" aria-label="Professional experience" tabIndex={-1}>
      <div className="container">
        <Reveal><SectionHeading eyebrow="02 / MY PROFESSIONAL JOURNEY" title="Experience that" accent="shapes perspective." description="A foundation in auditing. An evolving focus on finance and accounts receivable." /></Reveal>
        <div className="career-timeline">
          {portfolio.experience.map((experience, index) => (
            <Reveal className="timeline-entry" key={experience.id} delay={index * 0.08}>
              <div className="timeline-date"><span className="timeline-marker" aria-hidden="true" /><span>{experience.periodLabel}</span><p>{experience.period}</p></div>
              <details className="experience-card" open={index === 0}>
                <summary>
                  <span className={`company-icon${experience.logo ? " company-logo" : ""}`}>
                    {experience.logo ? (
                      <Image src={experience.logo} alt={`${experience.company} logo`} width={112} height={56} sizes="112px" />
                    ) : (
                      <BriefcaseBusiness size={24} strokeWidth={1.4} aria-hidden="true" />
                    )}
                  </span>
                  <span className="experience-main"><span className="experience-company">{experience.company}</span><h3>{experience.role}</h3></span>
                  <span className="expand-icon"><Plus size={19} aria-hidden="true" /><span className="sr-only">Toggle role details</span></span>
                </summary>
                <div className="experience-details">
                  <div className="experience-field"><ArrowDownRight size={17} aria-hidden="true" /><span>{experience.field}</span></div>
                  {experience.responsibilities.length > 0 && <ul className="responsibilities">{experience.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>}
                  <div className="badge-list">{experience.tags.map((tag) => <span key={tag} className="badge">{tag}</span>)}</div>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
