import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { News } from "./sections/News";
import { Bilan } from "./sections/Bilan";
import { President } from "./sections/President";
import { Agenda } from "./sections/Agenda";
import { Terrain } from "./sections/Terrain";
import { Agir } from "./sections/Agir";
import { WebTV } from "./sections/WebTV";
import { Footer } from "./sections/Footer";
import "./sections/sections.css";

export default function App() {
  return (
    <>
      <a className="sr-only" href="#contenu">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <News />
        <Bilan />
        <President />
        <Agenda />
        <Terrain />
        <Agir />
        <WebTV />
      </main>
      <Footer />
    </>
  );
}
