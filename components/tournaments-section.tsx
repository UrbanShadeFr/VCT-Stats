import { tournaments } from "@/lib/valorant-data";
import { Swords, Trophy, MapPin, DollarSign, Users, Star, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TournamentsSection() {
  return (
    <section id="tournaments" className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <Swords className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Tournament History</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Major Tournament Results
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Complete history of VCT Champions, Masters events, and regional playoffs with winners and MVPs.
          </p>
        </div>

        {/* Tournament Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tournaments.map((tournament) => (
            <Card key={tournament.id} className="group overflow-hidden transition-all hover:border-primary/50">
              <CardHeader className="relative pb-3">
                {/* Type Badge */}
                <div className={`absolute right-4 top-4 rounded-full px-2 py-0.5 text-xs font-medium ${
                  tournament.type === "International"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : tournament.type === "Masters"
                    ? "bg-purple-500/20 text-purple-400"
                    : "bg-blue-500/20 text-blue-400"
                }`}>
                  {tournament.type}
                </div>

                <CardTitle className="pr-20 text-lg">{tournament.name}</CardTitle>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {tournament.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {tournament.location}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Prize Pool */}
                <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-muted-foreground">Prize Pool</span>
                  </div>
                  <span className="font-bold text-green-400">{tournament.prizePool}</span>
                </div>

                {/* Results */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/20">
                        <Trophy className="h-3 w-3 text-yellow-400" />
                      </div>
                      <span className="text-sm text-muted-foreground">Winner</span>
                    </div>
                    <span className="font-semibold text-foreground">{tournament.winner}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-400/20">
                        <Trophy className="h-3 w-3 text-gray-400" />
                      </div>
                      <span className="text-sm text-muted-foreground">Runner-up</span>
                    </div>
                    <span className="text-foreground">{tournament.runnerUp}</span>
                  </div>
                </div>

                {/* MVP & Teams */}
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">MVP:</span>
                    <span className="font-medium text-primary">{tournament.mvp}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {tournament.teams} teams
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
