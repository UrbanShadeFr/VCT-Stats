import { Trophy, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-primary-foreground">V</span>
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-foreground">VCT STATS</span>
                <p className="text-xs text-muted-foreground">Valorant Esports Statistics</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Your comprehensive source for Valorant esports statistics. Track teams, players, 
              tournaments, and agent meta across all competitive regions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#teams" className="text-sm text-muted-foreground hover:text-primary">Team Rankings</a></li>
              <li><a href="#players" className="text-sm text-muted-foreground hover:text-primary">Player Stats</a></li>
              <li><a href="#tournaments" className="text-sm text-muted-foreground hover:text-primary">Tournaments</a></li>
              <li><a href="#compare" className="text-sm text-muted-foreground hover:text-primary">Team Compare</a></li>
            </ul>
          </div>

          {/* Statistics */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Stats</h3>
            <ul className="space-y-3">
              <li><a href="#maps" className="text-sm text-muted-foreground hover:text-primary">Map Analysis</a></li>
              <li><a href="#agents" className="text-sm text-muted-foreground hover:text-primary">Agent Meta</a></li>
              <li><span className="text-sm text-muted-foreground">Live Matches</span></li>
              <li><span className="text-sm text-muted-foreground">Predictions</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2024 VCT Stats. Not affiliated with Riot Games.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
