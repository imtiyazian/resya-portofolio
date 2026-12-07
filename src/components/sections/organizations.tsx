import { CalendarDays, GraduationCap, UsersRound } from "lucide-react";
import { portfolio } from "@/content/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";

export function Organizations() {
  return (
    <section
      id="organizations"
      className="section section-anchor organizations-section"
      aria-label="Organizational experience"
      tabIndex={-1}
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="03 / ORGANIZATIONAL EXPERIENCE"
            title="An active part of"
            accent="the university community."
            description="Student representation and research and development roles at Universitas Budi Luhur."
          />
        </Reveal>
        <div className="organizations-list">
          {portfolio.organizations.map((organization, index) => (
            <Reveal key={organization.id} delay={index * 0.06}>
              <article className="organization-card">
                <span className="organization-icon" aria-hidden="true">
                  <UsersRound size={25} strokeWidth={1.4} />
                </span>
                <div className="organization-main">
                  <p className="organization-name">{organization.organization}</p>
                  <h3>{organization.role}</h3>
                  <p className="organization-association">
                    <GraduationCap size={15} aria-hidden="true" />
                    <span>Associated with {organization.association}</span>
                  </p>
                </div>
                <p className="organization-period">
                  <CalendarDays size={14} aria-hidden="true" />
                  <span>{organization.period}</span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
