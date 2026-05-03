"use client";

import { useState } from "react";
import { teams, teamMapPerformance } from "@/lib/valorant-data";
import { GitCompare, Trophy, TrendingUp, Users, Map, ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function TeamCompareSection() {
  const [team1Id, setTeam1Id] = useState<number>(1);
  const [team2Id, setTeam2Id] = useState<number>(2);
  const [dropdown1Open, setDropdown1Open] = useState(false);
  const [dropdown2Open, setDropdown2Open] = useState(false);

  const team1 = teams.find((t) => t.id === team1Id)!;
  const team2 = teams.find((t) => t.id === team2Id)!;

  const compareStats = [
    { label: "World Ranking", key: "ranking", inverse: true },
    { label: "Win Rate", key: "winRate", suffix: "%" },
    { label: "Map Win Rate", key: "mapWinRate", suffix: "%" },
    { label: "Round Win Rate", key: "roundWinRate", suffix: "%" },
    { label: "Average ACS", key: "avgACS" },
    { label: "Average K/D", key: "avgKD" },
  ];

  const getComparison = (val1: number, val2: number, inverse = false) => {
    if (inverse) {
      if (val1 < val2) return "team1";
      if (val2 < val1) return "team2";
      return "tie";
    }
    if (val1 > val2) return "team1";
    if (val2 > val1) return "team2";
    return "tie";
  };

  return (
    <section id="compare" className="border-b border-border bg-secondary/30 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <GitCompare className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Team Comparison</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Compare Two Teams
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Analyze head-to-head statistics, map performance, and roster composition between teams.
          </p>
        </div>

        {/* Team Selectors */}
        <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          {/* Team 1 Dropdown */}
          <div className="relative w-full max-w-xs">
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => { setDropdown1Open(!dropdown1Open); setDropdown2Open(false); }}
            >
              <span className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-primary/20 text-xs font-bold text-primary">
                  #{team1.ranking}
                </span>
                {team1.name}
              </span>
              <ChevronDown className="h-4 w-4" />
            </Button>
            {dropdown1Open && (
              <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-border bg-card shadow-lg">
                {teams.filter((t) => t.id !== team2Id).map((team) => (
                  <button
                    key={team.id}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm hover:bg-secondary"
                    onClick={() => { setTeam1Id(team.id); setDropdown1Open(false); }}
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-secondary text-xs">
                      #{team.ranking}
                    </span>
                    {team.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20">
            <span className="text-lg font-bold text-primary">VS</span>
          </div>

          {/* Team 2 Dropdown */}
          <div className="relative w-full max-w-xs">
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => { setDropdown2Open(!dropdown2Open); setDropdown1Open(false); }}
            >
              <span className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-primary/20 text-xs font-bold text-primary">
                  #{team2.ranking}
                </span>
                {team2.name}
              </span>
              <ChevronDown className="h-4 w-4" />
            </Button>
            {dropdown2Open && (
              <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-border bg-card shadow-lg">
                {teams.filter((t) => t.id !== team1Id).map((team) => (
                  <button
                    key={team.id}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm hover:bg-secondary"
                    onClick={() => { setTeam2Id(team.id); setDropdown2Open(false); }}
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-secondary text-xs">
                      #{team.ranking}
                    </span>
                    {team.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Comparison Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Stats Comparison */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Statistics Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {compareStats.map((stat) => {
                  const val1 = team1[stat.key as keyof typeof team1] as number;
                  const val2 = team2[stat.key as keyof typeof team2] as number;
                  const winner = getComparison(val1, val2, stat.inverse);

                  return (
                    <div key={stat.key} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className={`font-semibold ${winner === "team1" ? "text-green-400" : "text-foreground"}`}>
                          {val1}{stat.suffix || ""}
                        </span>
                        <span className="text-muted-foreground">{stat.label}</span>
                        <span className={`font-semibold ${winner === "team2" ? "text-green-400" : "text-foreground"}`}>
                          {val2}{stat.suffix || ""}
                        </span>
                      </div>
                      <div className="flex h-2 gap-1">
                        <div
                          className={`h-full rounded-l transition-all ${winner === "team1" ? "bg-green-500" : "bg-muted-foreground/30"}`}
                          style={{ width: `${(val1 / (val1 + val2)) * 100}%` }}
                        />
                        <div
                          className={`h-full rounded-r transition-all ${winner === "team2" ? "bg-green-500" : "bg-muted-foreground/30"}`}
                          style={{ width: `${(val2 / (val1 + val2)) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Rosters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Rosters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="mb-2 text-sm font-semibold text-primary">{team1.name}</p>
                <div className="flex flex-wrap gap-2">
                  {team1.players.map((player) => (
                    <span key={player} className="rounded bg-secondary px-2 py-1 text-xs">
                      {player}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Coach: {team1.coach}</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="mb-2 text-sm font-semibold text-primary">{team2.name}</p>
                <div className="flex flex-wrap gap-2">
                  {team2.players.map((player) => (
                    <span key={player} className="rounded bg-secondary px-2 py-1 text-xs">
                      {player}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Coach: {team2.coach}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map Pool Comparison */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader className="border-b border-border bg-secondary/50">
              <CardTitle className="flex items-center gap-2 text-base">
                <Map className="h-4 w-4 text-primary" />
                {team1.name} Map Pool
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-muted-foreground">Best Maps</span>
                  <div className="flex gap-2">
                    {team1.bestMaps.map((map) => (
                      <span key={map} className="rounded bg-green-500/20 px-2 py-0.5 text-xs text-green-400">
                        {map}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-muted-foreground">Worst Maps</span>
                  <div className="flex gap-2">
                    {team1.worstMaps.map((map) => (
                      <span key={map} className="rounded bg-red-500/20 px-2 py-0.5 text-xs text-red-400">
                        {map}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-border bg-secondary/50">
              <CardTitle className="flex items-center gap-2 text-base">
                <Map className="h-4 w-4 text-primary" />
                {team2.name} Map Pool
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-muted-foreground">Best Maps</span>
                  <div className="flex gap-2">
                    {team2.bestMaps.map((map) => (
                      <span key={map} className="rounded bg-green-500/20 px-2 py-0.5 text-xs text-green-400">
                        {map}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-muted-foreground">Worst Maps</span>
                  <div className="flex gap-2">
                    {team2.worstMaps.map((map) => (
                      <span key={map} className="rounded bg-red-500/20 px-2 py-0.5 text-xs text-red-400">
                        {map}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements Comparison */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                <span className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-yellow-400" />
                  {team1.name} Achievements
                </span>
                <span className="text-sm font-normal text-green-400">{team1.earnings}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {team1.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Trophy className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{achievement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                <span className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-yellow-400" />
                  {team2.name} Achievements
                </span>
                <span className="text-sm font-normal text-green-400">{team2.earnings}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {team2.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Trophy className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{achievement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
