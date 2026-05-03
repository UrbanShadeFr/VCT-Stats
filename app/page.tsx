import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { TeamsSection } from "@/components/teams-section";
import { PlayersSection } from "@/components/players-section";
import { TournamentsSection } from "@/components/tournaments-section";
import { MapsSection } from "@/components/maps-section";
import { AgentsSection } from "@/components/agents-section";
import { TeamCompareSection } from "@/components/team-compare-section";
import { Footer } from "@/components/footer";

export default function ValorantStatsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TeamsSection />
        <PlayersSection />
        <TournamentsSection />
        <MapsSection />
        <AgentsSection />
        <TeamCompareSection />
      </main>
      <Footer />
    </div>
  );
}
