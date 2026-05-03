"use client";

import { useState } from "react";
import { agentStats, getRoleColor, getRoleBgColor, Role } from "@/lib/valorant-data";
import { BarChart3, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const roleFilters: { label: string; value: Role | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Duelist", value: "Duelist" },
  { label: "Controller", value: "Controller" },
  { label: "Initiator", value: "Initiator" },
  { label: "Sentinel", value: "Sentinel" },
];

export function AgentsSection() {
  const [roleFilter, setRoleFilter] = useState<Role | "All">("All");

  const filteredAgents = agentStats.filter(
    (agent) => roleFilter === "All" || agent.role === roleFilter
  ).sort((a, b) => b.pickRate - a.pickRate);

  const maxPickRate = Math.max(...filteredAgents.map((a) => a.pickRate));

  return (
    <section id="agents" className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <BarChart3 className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Agent Meta</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Agent Pick Rates & Performance
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Professional agent selection rates, win rates, and the top players on each agent.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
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

        {/* Agents Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAgents.map((agent) => (
            <Card key={agent.name} className="group overflow-hidden transition-all hover:border-primary/50">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{agent.name}</CardTitle>
                  <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${getRoleBgColor(agent.role)} ${getRoleColor(agent.role)}`}>
                    {agent.role}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Pick Rate Bar */}
                <div>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Pick Rate</span>
                    <span className="font-semibold text-primary">{agent.pickRate}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${(agent.pickRate / maxPickRate) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-secondary p-2 text-center">
                    <p className="text-lg font-bold text-foreground">{agent.winRate}%</p>
                    <p className="text-xs text-muted-foreground">Win Rate</p>
                  </div>
                  <div className="rounded-lg bg-secondary p-2 text-center">
                    <p className="text-lg font-bold text-foreground">{agent.avgACS}</p>
                    <p className="text-xs text-muted-foreground">Avg ACS</p>
                  </div>
                </div>

                {/* Top Players */}
                <div>
                  <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Top Players</p>
                  <div className="flex flex-wrap gap-1">
                    {agent.topPlayers.map((player) => (
                      <span key={player} className="rounded bg-primary/10 px-2 py-0.5 text-xs text-primary">
                        {player}
                      </span>
                    ))}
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
