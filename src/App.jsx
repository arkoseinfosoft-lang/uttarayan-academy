import Navbar from "./components/Navbar";
import AscensionArc from "./components/AscensionArc";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Programs from "./components/Programs";
import Achievers from "./components/Achievers";
import Admissions from "./components/Admissions";
import Footer from "./components/Footer";
import useScrollSpy from "./hooks/useScrollSpy";
import { ProgramProvider } from "./context/ProgramContext";
import { NAV_SECTIONS } from "./data/content";

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

export default function App() {
  const activeId = useScrollSpy(SECTION_IDS);

  return (
    <ProgramProvider>
      <div className="min-h-screen bg-white">
        <Navbar activeId={activeId} />
        <AscensionArc activeId={activeId} />
        <main>
          <Hero />
          <Philosophy />
          <Programs />
          <Achievers />
          <Admissions />
        </main>
        <Footer />
      </div>
    </ProgramProvider>
  );
}
