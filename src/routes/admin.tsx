import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/Section";
import { useSiteConfig, setSiteConfig, DEFAULT_CONFIG, type NewsItem } from "@/lib/siteConfig";
import { useEffect, useState } from "react";
import { Lock, Plus, Save, Trash2, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Dobeys RolePlay" },
      { name: "description", content: "Admin panel to manage Dobeys RolePlay site content." },
    ],
  }),
  component: AdminPage,
});

const ADMIN_PASSWORD = "dobeys2026";

function AdminPage() {
  const cfg = useSiteConfig();
  const [authed, setAuthed] = useState(() => (typeof sessionStorage !== "undefined" && sessionStorage.getItem("dobeys.admin") === "1"));
  const [pw, setPw] = useState("");
  const [ip, setIp] = useState(cfg.ip);
  const [discord, setDiscord] = useState(cfg.discord);
  const [news, setNews] = useState<NewsItem[]>(cfg.news);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("dobeys.admin") === "1") setAuthed(true);
  }, []);

  useEffect(() => {
    setIp(cfg.ip); setDiscord(cfg.discord); setNews(cfg.news);
  }, [cfg]);

  if (!authed) {
    return (
      <main>
        <Section eyebrow="Restricted" title="Admin Login" subtitle="Enter the admin password to manage site content.">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pw === ADMIN_PASSWORD) { sessionStorage.setItem("dobeys.admin", "1"); setAuthed(true); }
              else alert("Incorrect password");
            }}
            className="max-w-md mx-auto neon-border rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-neon"><Lock className="h-5 w-5" /><span className="font-display">Authentication</span></div>
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password" className="w-full rounded-lg bg-input/40 border border-border px-4 py-2.5 outline-none focus:border-neon transition" />
            <button className="w-full rounded-lg bg-gradient-to-r from-primary to-neon px-5 py-3 font-semibold text-primary-foreground shadow-glow-primary">Sign In</button>
          </form>
        </Section>
      </main>
    );
  }

  const save = () => {
    setSiteConfig({ ip, discord, news });
    setSaved(true); setTimeout(() => setSaved(false), 1500);
  };

  return (
    <main>
      <Section eyebrow="Control panel" title="Admin Dashboard" subtitle="Edit your server IP, Discord link and news updates. Changes appear instantly.">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="neon-border rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-xl">Server Settings</h3>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Server IP</label>
              <input value={ip} onChange={(e) => setIp(e.target.value)} className="mt-1 w-full rounded-lg bg-input/40 border border-border px-4 py-2.5 font-mono outline-none focus:border-neon" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Discord Link</label>
              <input value={discord} onChange={(e) => setDiscord(e.target.value)} className="mt-1 w-full rounded-lg bg-input/40 border border-border px-4 py-2.5 outline-none focus:border-neon" />
            </div>
          </div>

          <div className="neon-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl">News & Updates</h3>
              <button onClick={() => setNews([{ date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }), tag: "Update", title: "", desc: "" }, ...news])} className="inline-flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm hover:bg-accent">
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
            <div className="space-y-4">
              {news.map((n, i) => (
                <div key={i} className="glass rounded-xl p-4 space-y-3">
                  <div className="grid gap-3 md:grid-cols-3">
                    <input value={n.date} onChange={(e) => setNews(news.map((x, j) => j === i ? { ...x, date: e.target.value } : x))} placeholder="Date" className="rounded-lg bg-input/40 border border-border px-3 py-2 text-sm outline-none focus:border-neon" />
                    <input value={n.tag} onChange={(e) => setNews(news.map((x, j) => j === i ? { ...x, tag: e.target.value } : x))} placeholder="Tag" className="rounded-lg bg-input/40 border border-border px-3 py-2 text-sm outline-none focus:border-neon" />
                    <input value={n.title} onChange={(e) => setNews(news.map((x, j) => j === i ? { ...x, title: e.target.value } : x))} placeholder="Title" className="rounded-lg bg-input/40 border border-border px-3 py-2 text-sm outline-none focus:border-neon" />
                  </div>
                  <textarea value={n.desc} onChange={(e) => setNews(news.map((x, j) => j === i ? { ...x, desc: e.target.value } : x))} placeholder="Description" rows={2} className="w-full rounded-lg bg-input/40 border border-border px-3 py-2 text-sm outline-none focus:border-neon resize-none" />
                  <button onClick={() => setNews(news.filter((_, j) => j !== i))} className="inline-flex items-center gap-2 text-xs text-destructive hover:underline">
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              ))}
              {news.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No news items yet.</p>}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-end">
            <button onClick={() => { if (confirm("Reset all to defaults?")) { setSiteConfig(DEFAULT_CONFIG); } }} className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm hover:border-destructive hover:text-destructive transition">
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
            <button onClick={save} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-neon px-6 py-3 font-semibold text-primary-foreground shadow-glow-primary hover:shadow-glow-neon transition">
              <Save className="h-4 w-4" /> {saved ? "Saved!" : "Save Changes"}
            </button>
          </div>
        </div>
      </Section>
    </main>
  );
}
