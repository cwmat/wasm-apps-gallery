import { Shield, Globe, Server, Lock } from "lucide-react";

const badges = [
  { icon: Shield, label: "MIT License" },
  { icon: Globe, label: "Fully Client-Side" },
  { icon: Server, label: "No Server Required" },
  { icon: Lock, label: "Your Data Stays Local" },
];

export default function Footer() {
  return (
    <footer className="mt-auto px-6 pt-8 pb-8 text-center">
      <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
        {badges.map(({ icon: Icon, label }) => (
          <span
            key={label}
            className="border-border/50 text-text-muted inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs"
          >
            <Icon className="h-3 w-3" />
            {label}
          </span>
        ))}
      </div>
      <p className="text-text-muted text-xs">
        &copy; {new Date().getFullYear()} cwmat
      </p>
    </footer>
  );
}
