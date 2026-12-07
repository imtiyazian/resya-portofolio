import { portfolio } from "@/content/portfolio";
import { Icon, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function Skills() {
  const groups = [...portfolio.skills, ...portfolio.additionalCompetencies];
  return (
    <section id="skills" className="section section-anchor skills-section" aria-label="Professional skills" tabIndex={-1}>
      <div className="container">
        <Reveal><SectionHeading eyebrow="05 / PROFESSIONAL TOOLKIT" title="A balanced set of" accent="capabilities." description="Technical understanding, analytical thinking, and the professional skills that bring them together." /></Reveal>
        <div className="skills-grid">
          {groups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.06}>
              <article className="skill-card"><div className="skill-card-top"><span className="skill-icon"><Icon name={group.icon} size={26} /></span><span className="card-index">0{index + 1}</span></div><h3>{group.title}</h3><p>{group.description}</p><div className="badge-list">{group.skills.map((skill) => <span className="badge" key={skill}>{skill}</span>)}</div></article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
