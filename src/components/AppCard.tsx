import { ExternalLink } from "lucide-react";
import type { AppData } from "../data/apps";

interface AppCardProps {
  app: AppData;
}

export default function AppCard({ app }: AppCardProps) {
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className="border-border bg-surface-1/80 hover:border-accent/40 hover:shadow-accent/10 group block overflow-hidden rounded-xl border backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
    >
      {/* Screenshot area */}
      <div className="bg-surface-2 relative aspect-video overflow-hidden">
        <img
          src={app.screenshot}
          alt={`${app.name} screenshot`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
          }}
        />
        {/* Dark gradient overlay */}
        <div className="from-surface-0/90 via-surface-0/30 absolute inset-0 bg-gradient-to-t to-transparent" />
        {/* App name overlay */}
        <div className="absolute bottom-3 left-4 right-4">
          <h2 className="text-text-primary flex items-center gap-2 text-xl font-semibold">
            {app.name}
            <ExternalLink className="text-accent h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </h2>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <p className="text-text-secondary mb-3 text-sm leading-relaxed">
          {app.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {app.tags.map((tag) => (
            <span
              key={tag}
              className="bg-accent/10 text-accent rounded-full px-2.5 py-0.5 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
