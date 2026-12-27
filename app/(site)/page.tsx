import { Hero } from "@/components/hero";
import { QuickAccess } from "@/components/quick-access";
import { FeaturedOpportunities } from "@/components/featured-opportunities";
import { ByNationality } from "@/components/by-nationality";
import { GuidesSection } from "@/components/guides-section";
import { StoriesSection } from "@/components/stories-section";
import { AboutPam } from "@/components/about-pam";
import { Newsletter } from "@/components/newsletter";
import { getSiteSettings } from "@/lib/data/site-settings";

// Deadlines move every day even when the content does not.
export const revalidate = 3600;

export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <main>
      <Hero />
      <FeaturedOpportunities />
      <ByNationality />
      <GuidesSection />
      <QuickAccess />
      <StoriesSection />
      <AboutPam />
      <Newsletter title={settings.newsletterTitle} body={settings.newsletterBody} />
    </main>
  );
}
