import { Activity, Users, Wifi, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useSiteConfig } from "@/lib/siteConfig";

export function ServerStatus() {
  const [copied, setCopied] = useState(false);
  const { ip } = useSiteConfig();

  const copy = () => {
    navigator.clipboard.writeText(ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="grid gap-4 md:grid-cols-4">
      <div className="md:col-span-2 neon-border rounded-xl p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Server IP</p>
          <p className="font-mono text-lg md:text-xl text-neon text-glow break-all">{ip}</p>
        </div>
        <button onClick={copy} className="flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-sm hover:bg-accent transition">
          {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <StatCard icon={<span className="h-2.5 w-2.5 rounded-full bg-success pulse-dot" />} label="Status" value="Online" valueClass="text-success" />
      <StatCard icon={<Users className="h-4 w-4 text-neon" />} label="Players" value="124 / 500" />
      <StatCard icon={<Wifi className="h-4 w-4 text-neon" />} label="Ping" value="32 ms" />
      <StatCard icon={<Activity className="h-4 w-4 text-neon" />} label="Uptime" value="99.9%" />
    </div>
  );
}

function StatCard({ icon, label, value, valueClass = "" }: { icon: React.ReactNode; label: string; value: string; valueClass?: string }) {
  return (
    <div className="glass rounded-xl p-5 hover:-translate-y-1 transition-transform">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        {icon} {label}
      </div>
      <p className={`mt-2 text-xl font-display ${valueClass}`}>{value}</p>
    </div>
  );
}
