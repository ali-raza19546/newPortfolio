import { PortfolioHero } from "@/components/portfolio-hero";
import { AboutSection } from "@/components/about-section";
import { TechStackSection } from "@/components/tech-stack-section";
import { SelectedWork } from "@/components/selected-work";
import { CredentialsSection } from "@/components/credentials-section";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ContactFooter } from "@/components/contact-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { EngineeringSection } from "@/components/engineering-section";

export default function Page() {
  return (
    <PortfolioHero>
      <ScrollReveal>
        <AboutSection />
      </ScrollReveal>
      <ScrollReveal>
        <TechStackSection />
      </ScrollReveal>
      <ScrollReveal>
        <EngineeringSection />
      </ScrollReveal>
      <ScrollReveal>
        <SelectedWork />
      </ScrollReveal>
      <ScrollReveal>
        <CredentialsSection />
      </ScrollReveal>
      <ScrollReveal>
        <ExperienceTimeline />
      </ScrollReveal>
      <ScrollReveal>
        <ContactFooter />
      </ScrollReveal>
    </PortfolioHero>
  );
}
