import { portfolio } from "@/content/portfolio";
import { Eyebrow, Icon } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function Values() {
  return (
    <section className="section values-section" aria-labelledby="values-title">
      <div className="container">
        <Reveal className="values-heading"><Eyebrow>THE PRINCIPLES BEHIND MY WORK</Eyebrow><h2 id="values-title">Good work begins with <em>strong values.</em></h2></Reveal>
        <div className="values-grid">
          {portfolio.values.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.05}><article className="value-card"><Icon name={value.icon} size={28} /><h3>{value.title}</h3><p>{value.description}</p></article></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
