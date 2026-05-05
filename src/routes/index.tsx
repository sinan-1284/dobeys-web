import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Users2, Coins, Car, CalendarDays, Shield, ArrowRight, Download, MessageCircle } from "lucide-react";
import heroImg from "@/assets/hero-city.jpg";
import { ServerStatus } from "@/components/ServerStatus";
import { Section } from "@/components/Section";
import { useSiteConfig } from "@/lib/siteConfig";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dobeys RolePlay — SA-MP Roleplay Server" },
      { name: "description", content: "Join Dobeys RolePlay, the ultimate SA-MP roleplay server. Jobs, gangs, economy, custom vehicles and more." },
      { property: "og:title", content: "Dobeys RolePlay — SA-MP Roleplay Server" },
      { property: "og:description", content: "Experience the ultimate roleplay world in San Andreas." },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Briefcase, title: "Jobs System", desc: "30+ legal & illegal careers — trucker, mechanic, paramedic, hitman." },
  { icon: Users2, title: "Gangs & Factions", desc: "Police, mafia, street crews. Build your empire or uphold the law." },
  { icon: Coins, title: "Player Economy", desc: "Real estate, businesses, stocks. Grind your way to the top." },
  { icon: Car, title: "Custom Vehicles", desc: "200+ tuned cars with custom handling, paintjobs and dealerships." },
  { icon: CalendarDays, title: "Live Events", desc: "Weekly missions, tournaments and admin-led story arcs." },
  { icon: Shield, title: "Active Staff", desc: "24/7 moderation. Fair, transparent and community-driven." },
];

function Index() {
  const { discord, news } = useSiteConfig();
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" width={1920} height={1080} className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
          <div className="absolute inset-0 grid-bg opacity-30" />
        </div>
        <div className="container relative mx-auto px-6 py-28 md:py-40 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs uppercase tracking-widest text-neon backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-success pulse-dot" /> Server Online — 124 players
          </span>
          <h1 className="mt-6 font-display text-5xl md:text-8xl font-black tracking-tight">
            <span className="text-gradient">DOBEYS</span> ROLEPLAY
          </h1>
          <p className="mt-5 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the ultimate roleplay world. Forge your story across the streets of San Andreas.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/join" className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-neon px-7 py-3.5 font-semibold text-primary-foreground shadow-glow-primary hover:shadow-glow-neon transition-all hover:-translate-y-0.5">
              Join Now <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href={discord} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 backdrop-blur px-7 py-3.5 font-semibold hover:border-neon hover:text-neon transition-all">
              <MessageCircle className="h-4 w-4" /> Discord
            </a>
          </div>
        </div>
      </section>

      {/* SERVER STATUS */}
      <section className="container mx-auto px-6 -mt-16 relative z-10">
        <ServerStatus />
      </section>

      {/* FEATURES */}
      <Section eyebrow="What we offer" title="Built for serious roleplay" subtitle="Everything you need to live a second life in San Andreas — refined over years of community feedback.">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group neon-border rounded-2xl p-6 hover:-translate-y-1 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-neon/20 text-neon group-hover:shadow-glow-neon transition">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-xl font-display">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* HOW TO JOIN */}
      <Section eyebrow="Getting started" title="How to join" subtitle="Four steps and you're in-game.">
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { n: "01", t: "Install SA-MP", d: "Download GTA: San Andreas + the SA-MP 0.3.7 client." },
            { n: "02", t: "Add our IP", d: "Add the server IP from the join page to your favourites." },
            { n: "03", t: "Create character", d: "Pick a name, backstory and spawn into Los Santos." },
            { n: "04", t: "Roleplay!", d: "Find a job, join a faction, build your legacy." },
          ].map((s) => (
            <div key={s.n} className="relative glass rounded-2xl p-6">
              <div className="font-display text-5xl text-gradient opacity-80">{s.n}</div>
              <h4 className="mt-3 font-display text-lg">{s.t}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/join" className="inline-flex items-center gap-2 rounded-lg border border-neon/40 bg-neon/10 px-6 py-3 text-sm font-semibold text-neon hover:bg-neon/20 transition">
            <Download className="h-4 w-4" /> Full join guide & downloads
          </Link>
        </div>
      </Section>

      {/* NEWS */}
      <Section eyebrow="From the team" title="News & Updates">
        <div className="grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <article key={n.title} className="glass rounded-2xl p-6 hover:border-neon/60 transition group">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-primary/20 text-neon px-2.5 py-1 uppercase tracking-wider">{n.tag}</span>
                <time className="text-muted-foreground">{n.date}</time>
              </div>
              <h3 className="mt-4 font-display text-lg group-hover:text-neon transition">{n.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{n.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* DISCORD */}
      <Section eyebrow="Community" title="Join 12,000+ players on Discord" subtitle="Get support, find crews, follow announcements and shape the server's future.">
        <div className="mx-auto max-w-3xl neon-border rounded-3xl p-10 text-center bg-gradient-to-br from-primary/10 to-neon/5">
          <MessageCircle className="mx-auto h-12 w-12 text-neon float" />
          <h3 className="mt-6 font-display text-2xl md:text-3xl break-all">{discord.replace(/^https?:\/\//, "")}</h3>
          <p className="mt-3 text-muted-foreground">Daily events, giveaways and a dedicated support team.</p>
          <a href={discord} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-neon px-8 py-3.5 font-semibold text-primary-foreground shadow-glow-primary hover:shadow-glow-neon transition-all">
            Join the Community <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Section>
    </main>
  );
}
