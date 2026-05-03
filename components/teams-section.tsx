"use client";

import { useState } from "react";
import { teams } from "@/lib/valorant-data";
import { Trophy, TrendingUp, TrendingDown, ChevronDown, ChevronUp, MapPin, DollarSign, Calendar, Users, Medal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function TeamsSection() {
  const [expandedTeam, setExpandedTeam] = useState<number | null>(null);

  return (
    <section id="teams" className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <Trophy className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Team Rankings</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Top 10 Professional Teams
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            The best Valorant teams in the world, ranked by performance, win rate, and tournament achievements.
          </p>
        </div>

        {/* Teams Grid */}
        <div className="space-y-4">
          {teams.map((team, index) => (
            <Card
              key={team.id}
              className={`overflow-hidden transition-all ${
                expandedTeam === team.id ? "ring-2 ring-primary" : "hover:border-primary/50"
              }`}
            >
              <CardHeader className="p-0">
                <button
                  onClick={() => setExpandedTeam(expandedTeam === team.id ? null : team.id)}
                  className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-secondary/50 lg:p-6"
                >
                  <div className="flex items-center gap-4">
                    {/* Rank */}
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-bold ${
                      index === 0 ? "bg-yellow-500/20 text-yellow-400" :
                      index === 1 ? "bg-gray-400/20 text-gray-300" :
                      index === 2 ? "bg-orange-500/20 text-orange-400" :
                      "bg-secondary text-muted-foreground"
                    }`}>
                      #{team.ranking}
                    </div>

                    {/* Team Info */}
                    <div>
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg font-bold">{team.name}</CardTitle>
                        <span className="rounded bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                          {team.shortName}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {team.region}
                        </span>
                        <span>{team.country}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {/* Stats */}
                    <div className="hidden items-center gap-6 sm:flex">
                      <div className="text-center">
                        <p className="text-lg font-bold text-foreground">{team.winRate}%</p>
                        <p className="text-xs text-muted-foreground">Win Rate</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-foreground">{team.avgACS}</p>
                        <p className="text-xs text-muted-foreground">Avg ACS</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {team.recentForm.map((result, i) => (
                          <span
                            key={i}
                            className={`flex h-6 w-6 items-center justify-center rounded text-xs font-bold ${
                              result === "W"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {result}
                          </span>
                        ))}
                      </div>
                    </div>
                    {expandedTeam === team.id ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
              </CardHeader>

              {/* Expanded Content */}
              {expandedTeam === team.id && (
                <CardContent className="border-t border-border bg-secondary/30 p-4 lg:p-6">
                  <div className="grid gap-6 lg:grid-cols-3">
                    {/* Team Details */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 font-semibold text-foreground">
                        <Users className="h-4 w-4 text-primary" />
                        Team Details
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Founded</span>
                          <span className="text-foreground">{team.founded}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Coach</span>
                          <span className="text-foreground">{team.coach}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Map Win Rate</span>
                          <span className="text-foreground">{team.mapWinRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Round Win Rate</span>
                          <span className="text-foreground">{team.roundWinRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Avg K/D</span>
                          <span className="text-foreground">{team.avgKD}</span>
                        </div>
                      </div>
                    </div>

                    {/* Map Performance */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 font-semibold text-foreground">
                        <TrendingUp className="h-4 w-4 text-green-400" />
                        Map Performance
                      </h4>
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">Best Maps</p>
                        <div className="flex flex-wrap gap-2">
                          {team.bestMaps.map((map) => (
                            <span key={map} className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">
                              {map}
                            </span>
                          ))}
                        </div>
                        <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">Worst Maps</p>
                        <div className="flex flex-wrap gap-2">
                          {team.worstMaps.map((map) => (
                            <span key={map} className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400">
                              {map}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Achievements & Players */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 font-semibold text-foreground">
                        <Medal className="h-4 w-4 text-yellow-400" />
                        Achievements
                      </h4>
                      <div className="space-y-2">
                        {team.achievements.slice(0, 3).map((achievement, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm">
                            <Trophy className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                            <span className="text-muted-foreground">{achievement}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2">
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">Roster</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {team.players.map((player) => (
                            <span key={player} className="rounded bg-secondary px-2 py-1 text-xs text-foreground">
                              {player}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-2 text-sm">
                        <DollarSign className="h-4 w-4 text-green-400" />
                        <span className="text-muted-foreground">Total Earnings:</span>
                        <span className="font-semibold text-green-400">{team.earnings}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
