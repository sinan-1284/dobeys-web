import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import { ShieldAlert, UserX, MessageSquareWarning, Car, Crosshair, Gavel } from "lucide-react";

export const Route = createFileRoute("/rules")({
  head: () => ({
    meta: [
      { title: "Server Rules — Dobeys RolePlay" },
      { name: "description", content: "Read the official Dobeys RolePlay server rules before joining." },
    ],
  }),
  component: RulesPage,
});

const categories = [
  {
    icon: ShieldAlert, title: "General Conduct",
    rules: [
      "Respect all players and staff at all times.",
      "No racism, sexism, or hate speech of any kind.",
      "English only in /global and main chat channels.",
      "Cheats, exploits, or third-party mods are an instant ban.",
    ],
  },
  {
    icon: UserX, title: "Roleplay Rules",
    rules: [
      "Stay in character (IC) at all times in public areas.",
      "No metagaming — do not use OOC info in-character.",
      "No powergaming — your actions must be realistic.",
      "Character names must be realistic and roleplay-appropriate.",
    ],
  },
  {
    icon: Crosshair, title: "Combat & DM",
    rules: [
      "No random Deathmatch (DM). All combat must have IC reason.",
      "Initiate roleplay before engaging hostile actions.",
      "No revenge killing within 30 minutes of death.",
      "Respect new-life rule — forget the events leading to your death.",
    ],
  },
  {
    icon: Car, title: "Vehicle Rules",
    rules: [
      "Drive realistically. No ramming or driving on sidewalks.",
      "No vehicle deathmatch (VDM) without IC reasoning.",
      "Helmets required when riding motorcycles.",
    ],
  },
  {
    icon: MessageSquareWarning, title: "Communication",
    rules: [
      "Use /b for OOC chat — keep it minimal.",
      "Do not advertise other servers.",
      "Discord rules apply on our official Discord server.",
    ],
  },
  {
    icon: Gavel, title: "Punishments",
    rules: [
      "Warnings → Kick → Temp ban → Permanent ban.",
      "Appeal bans on our Discord under #ban-appeals.",
      "Staff decisions are final — discuss in DMs only.",
    ],
  },
];

function RulesPage() {
  return (
    <main>
      <Section eyebrow="Read before joining" title="Server Rules" subtitle="Breaking these will result in administrative action. Ignorance is not an excuse.">
        <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
          {categories.map((c) => (
            <div key={c.title} className="neon-border rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-neon">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl">{c.title}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {c.rules.map((r, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neon" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
