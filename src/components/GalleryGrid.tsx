import { apps } from "../data/apps";
import AppCard from "./AppCard";

export default function GalleryGrid() {
  return (
    <main className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-6 pb-16 md:grid-cols-2 lg:grid-cols-3">
      {apps.map((app) => (
        <AppCard key={app.id} app={app} />
      ))}
    </main>
  );
}
