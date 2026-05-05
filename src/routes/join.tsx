import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "How to Join — Dobeys RolePlay" },
      { name: "description", content: "Step-by-step guide to join Dobeys RolePlay SA-MP server with download links." },
    ],
  }),
  component: JoinPage,
});

const steps = [
  { t: "Install GTA: San Andreas", d: "You'll need the original PC version of GTA: San Andreas (Steam or disc). The Definitive Edition is NOT supported." },
  { t: "Download SA-MP 0.3.7", d: "Get the official SA-MP client and install it into your GTA: SA folder." },
  { t: "Launch SA-MP", d: "Open samp.exe from your GTA: SA install folder." },
  { t: "Add our server", d: "Go to the Favorites tab → Add Server → enter our server IP." },
  { t: "Connect & enjoy", d: "Double-click our server, set your nickname, and spawn into Los Santos." },
];

function JoinPage() {
  return (
    <main>
      <Section eyebrow="Get in-game" title="How to Join" subtitle="Follow these steps to start your roleplay journey on Dobeys RP.">
        <div className="max-w-3xl mx-auto">

          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={i} className="glass rounded-2xl p-6 flex gap-5">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-neon font-display text-xl font-bold text-primary-foreground shadow-glow-primary">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-display text-lg">{s.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <a href="https://www.sa-mp.mp/" target="_blank" rel="noreferrer" className="neon-border rounded-xl p-5 hover:-translate-y-1 transition flex items-center justify-between">
              <div>
                <p className="font-display">SA-MP Client</p>
                <p className="text-xs text-muted-foreground">Official 0.3.7 download</p>
              </div>
              <ExternalLink className="h-4 w-4 text-neon" />
            </a>
            <a href="https://store.steampowered.com/app/12120/" target="_blank" rel="noreferrer" className="neon-border rounded-xl p-5 hover:-translate-y-1 transition flex items-center justify-between">
              <div>
                <p className="font-display">GTA: San Andreas</p>
                <p className="text-xs text-muted-foreground">PC original version</p>
              </div>
              <ExternalLink className="h-4 w-4 text-neon" />
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}
