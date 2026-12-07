import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Organizations } from "@/components/sections/organizations";
import { Education } from "@/components/sections/education";
import { Skills } from "@/components/sections/skills";
import { Publications } from "@/components/sections/publications";
import { Values } from "@/components/sections/values";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";
import { portfolio } from "@/content/portfolio";
import { absoluteUrl } from "@/lib/site";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.name,
    url: absoluteUrl("/"),
    description: portfolio.introduction,
    sameAs: [portfolio.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: portfolio.education.university },
    knowsAbout: portfolio.skills.flatMap((group) => group.skills),
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}><Hero /><About /><Experience /><Organizations /><Education /><Skills /><Publications /><Values /><Contact /></main>
      <Footer buildYear={new Date().getFullYear()} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
