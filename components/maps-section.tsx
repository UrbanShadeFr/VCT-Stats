"use client";

import { mapStats, teamMapPerformance, teams } from "@/lib/valorant-data";
import { Map, TrendingUp, TrendingDown, Clock, Target, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MapsSection() {
  const topTeams = teams.slice(0, 3);

  return (
    <section id="maps" className="border-b border-border bg-secondary/30 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <Map className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Map Statistics</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Map Pool Analysis
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Pick rates, attack/defense win rates, and team performance across all competitive maps.
          </p>
        </div>

        {/* Map Stats Grid */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mapStats.map((map) => (
            <Card key={map.name} className="group overflow-hidden transition-all hover:border-primary/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{map.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Pick Rate */}
                <div>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Pick Rate</span>
                    <span className="font-semibold text-foreground">{map.pickRate}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${map.pickRate * 5}%` }}
                    />
                  </div>
                </div>

                {/* Attack/Defense */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-secondary p-2 text-center">
                    <div className="flex items-center justify-center gap-1 text-orange-400">
                      <Target className="h-3 w-3" />
                      <span className="text-xs">ATK</span>
                    </div>
                    <p className="mt-1 font-bold">{map.attackWinRate}%</p>
                  </div>
                  <div className="rounded-lg bg-secondary p-2 text-center">
                    <div className="flex items-center justify-center gap-1 text-blue-400">
                      <Shield className="h-3 w-3" />
                      <span className="text-xs">DEF</span>
                    </div>
                    <p className="mt-1 font-bold">{map.defenseWinRate}%</p>
                  </div>
                </div>

                {/* Avg Round Length */}
                <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2 text-sm">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    Avg Round
                  </span>
                  <span>{map.avgRoundLength}min</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Team Map Performance */}
        <div>
          <h3 className="mb-6 text-xl font-bold text-foreground">Top Teams Map Performance</h3>
          <div className="grid gap-6 lg:grid-cols-3">
            {topTeams.map((team) => {
              const performance = teamMapPerformance[team.name];
              if (!performance) return null;

              const sortedMaps = Object.entries(performance).sort(
                ([, a], [, b]) => b.winRate - a.winRate
              );

              return (
                <Card key={team.id} className="overflow-hidden">
                  <CardHeader className="border-b border-border bg-secondary/50">
                    <div className="flex items-center justify-between">
                      <CardTitle>{team.name}</CardTitle>
                      <span className="text-sm text-muted-foreground">#{team.ranking} World</span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-border">
                      {sortedMaps.map(([mapName, stats], index) => (
                        <div key={mapName} className="flex items-center justify-between px-4 py-3">
                          <div className="flex items-center gap-3">
                            <span className={`flex h-6 w-6 items-center justify-center rounded text-xs font-medium ${
                              index < 3 ? "bg-green-500/20 text-green-400" : "bg-secondary text-muted-foreground"
                            }`}>
                              {index + 1}
                            </span>
                            <span className="font-medium">{mapName}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <span className={`font-semibold ${
                              stats.winRate >= 70 ? "text-green-400" :
                              stats.winRate >= 55 ? "text-yellow-400" : "text-red-400"
                            }`}>
                              {stats.winRate}%
                            </span>
                            <span className={`flex items-center gap-1 ${
                              stats.roundDiff > 0 ? "text-green-400" : "text-red-400"
                            }`}>
                              {stats.roundDiff > 0 ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {stats.roundDiff > 0 ? "+" : ""}{stats.roundDiff}
                            </span>
                            <span className="text-muted-foreground">{stats.gamesPlayed}G</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
