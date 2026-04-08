import Background3D from "./components/Background3D";
import Header from "./components/Header";
import GalleryGrid from "./components/GalleryGrid";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-app-gradient-animated relative min-h-dvh">
      <Background3D />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <Header />
        <GalleryGrid />
        <Footer />
      </div>
    </div>
  );
}
