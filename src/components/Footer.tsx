import { Link } from "@tanstack/react-router";
import { Gamepad2 } from "lucide-react";
import { useSiteConfig } from "@/lib/siteConfig";

export function Footer() {
  const { ip, discord } = useSiteConfig();
  return (
    <footer className="border-t border-border mt-24">
      <div className="container mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-neon">
              <Gamepad2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold tracking-wider">DSRP</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">The ultimate SA-MP roleplay experience. Build your story in Los Santos.</p>
        </div>
        <div>
          <h4 className="font-display text-sm mb-3 text-foreground">Navigate</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-neon transition">Home</Link></li>
            <li><Link to="/rules" className="hover:text-neon transition">Rules</Link></li>
            <li><Link to="/join" className="hover:text-neon transition">Join</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm mb-3 text-foreground">Community</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href={discord} className="hover:text-neon transition">Discord Server</a></li>
            <li className="text-xs break-all">IP: <span className="text-neon font-mono">{ip}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Dobeys Roleplay. Not affiliated with Rockstar Games or Take-Two Interactive.
      </div>
    </footer>
  );
}
