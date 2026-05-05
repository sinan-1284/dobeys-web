import { Link } from "@tanstack/react-router";
import { Gamepad2, Menu, X } from "lucide-react";
import { useState } from "react";
import { useSiteConfig } from "@/lib/siteConfig";

const links = [
  { to: "/", label: "Home" },
  { to: "/rules", label: "Rules" },
  { to: "/join", label: "Join" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { discord } = useSiteConfig();
  return (
    <header className="sticky top-0 z-50 glass">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-neon shadow-glow-primary group-hover:scale-110 transition-transform">
            <Gamepad2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold tracking-wider">DS<span className="text-gradient">RP</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-neon after:transition-all hover:after:w-full" activeProps={{ className: "text-foreground after:w-full" }}>
              {l.label}
            </Link>
          ))}
          <a href={discord} target="_blank" rel="noreferrer" className="rounded-md bg-gradient-to-r from-primary to-neon px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow-primary hover:shadow-glow-neon transition-all">
            Join Discord
          </a>
        </nav>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border px-6 py-4 flex flex-col gap-4 glass">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-sm font-medium">{l.label}</Link>
          ))}
          <a href={discord} className="rounded-md bg-gradient-to-r from-primary to-neon px-4 py-2 text-sm font-semibold text-center text-primary-foreground">Discord</a>
        </div>
      )}
    </header>
  );
}
