import Image from "next/image";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function Education() {
  const education = portfolio.education;
  return (
    <section id="education" className="section section-anchor education-section" aria-labelledby="education-title" tabIndex={-1}>
      <div className="container education-layout">
        <Reveal className="education-intro">
          <Eyebrow>04 / EDUCATION</Eyebrow>
          <h2 id="education-title">Knowledge as<br /><em>a foundation.</em></h2>
          <p>An academic grounding in accounting, with a lasting commitment to learning.</p>
          <span className="education-decoration" aria-hidden="true"><GraduationCap size={78} strokeWidth={0.8} /></span>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="education-card">
            <div className="education-card-top">
              <span className={`university-icon${education.logo ? " university-logo" : ""}`}>
                {education.logo ? (
                  <Image src={education.logo} alt={`${education.university} logo`} width={62} height={62} sizes="62px" />
                ) : (
                  <GraduationCap size={29} strokeWidth={1.3} aria-hidden="true" />
                )}
              </span>
              <span className="education-level">HIGHER EDUCATION</span>
            </div>
            <h3>{education.university}</h3>
            <p className="education-degree">{education.degree}</p>
            <p className="education-location"><MapPin size={14} aria-hidden="true" />{education.location}</p>
            <div className="academic-focus"><h4>ACADEMIC FOCUS</h4><ul>{education.focus.map((focus) => <li key={focus}><ArrowUpRight size={14} aria-hidden="true" />{focus}</li>)}</ul></div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
