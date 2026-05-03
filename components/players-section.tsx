"use client";

import { useState } from "react";
import { players, getRoleColor, getRoleBgColor, Role } from "@/lib/valorant-data";
import { Users, Search, Filter, ChevronDown, ChevronUp, Target, Crosshair, Shield, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const roleFilters: { label: string; value: Role | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Duelist", value: "Duelist" },
  { label: "Controller", value: "Controller" },
  { label: "Initiator", value: "Initiator" },
  { label: "Sentinel", value: "Sentinel" },
];

export function PlayersSection() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "All">("All");
  const [expandedPlayer, setExpandedPlayer] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredPlayers = players.filter((player) => {
    const matchesSearch = player.name.toLowerCase().includes(search.toLowerCase()) ||
      player.team.toLowerCase().includes(search.toLowerCase()) ||
      player.realName.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "All" || player.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const displayedPlayers = showAll ? filteredPlayers : filteredPlayers.slice(0, 20);

  return (
    <section id="players" className="border-b border-border bg-secondary/30 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Player Statistics</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Top 50 Professional Players
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Detailed statistics on the best Valorant players including ACS, K/D, headshot percentage, and more.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search players or teams..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {roleFilters.map((role) => (
              <Button
                key={role.value}
                variant={roleFilter === role.value ? "default" : "outline"}
                size="sm"
                onClick={() => setRoleFilter(role.value)}
                className={roleFilter === role.value ? "" : "hover:bg-secondary"}
              >
                {role.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayedPlayers.map((player, index) => (
            <Card
              key={player.id}
              className={`group cursor-pointer overflow-hidden transition-all hover:border-primary/50 ${
                expandedPlayer === player.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setExpandedPlayer(expandedPlayer === player.id ? null : player.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">#{index + 1}</span>
                      <CardTitle className="text-lg">{player.name}</CardTitle>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{player.realName}</p>
                  </div>
                  <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${getRoleBgColor(player.role)} ${getRoleColor(player.role)}`}>
                    {player.role}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="pb-4">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{player.team}</span>
                  <span className="text-muted-foreground">{player.country}</span>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-secondary p-2 text-center">
                    <p className="text-lg font-bold text-foreground">{player.acs}</p>
                    <p className="text-xs text-muted-foreground">ACS</p>
                  </div>
                  <div className="rounded-lg bg-secondary p-2 text-center">
                    <p className="text-lg font-bold text-foreground">{player.kd}</p>
                    <p className="text-xs text-muted-foreground">K/D</p>
                  </div>
                  <div className="rounded-lg bg-secondary p-2 text-center">
                    <p className="text-lg font-bold text-primary">{player.winRate}%</p>
                    <p className="text-xs text-muted-foreground">Win</p>
                  </div>
                </div>

                {/* Main Agents */}
                <div className="mt-3">
                  <p className="mb-1 text-xs text-muted-foreground">Main Agents</p>
                  <div className="flex flex-wrap gap-1">
                    {player.mainAgents.map((agent) => (
                      <span key={agent} className="rounded bg-primary/10 px-2 py-0.5 text-xs text-primary">
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expanded Stats */}
                {expandedPlayer === player.id && (
                  <div className="mt-4 space-y-3 border-t border-border pt-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Target className="h-3 w-3 text-primary" />
                        <span className="text-muted-foreground">ADR:</span>
                        <span className="font-medium">{player.adr}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Crosshair className="h-3 w-3 text-primary" />
                        <span className="text-muted-foreground">HS%:</span>
                        <span className="font-medium">{player.headshot}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="h-3 w-3 text-primary" />
                        <span className="text-muted-foreground">KAST:</span>
                        <span className="font-medium">{player.kast}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="h-3 w-3 text-primary" />
                        <span className="text-muted-foreground">FK%:</span>
                        <span className="font-medium">{player.firstKillRate}%</span>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Clutch Rate</span>
                        <span>{player.clutchRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Age</span>
                        <span>{player.age} years</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Earnings</span>
                        <span className="text-green-400">{player.earnings}</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Show More Button */}
        {filteredPlayers.length > 20 && (
          <div className="mt-8 text-center">
            <Button
              variant="outline"
              onClick={() => setShowAll(!showAll)}
              className="gap-2"
            >
              {showAll ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  Show Less
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  Show All {filteredPlayers.length} Players
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
