import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Groups } from "@/components/sections/Groups";
import { Nutrition } from "@/components/sections/Nutrition";
import { Gallery } from "@/components/sections/Gallery";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";
import { JsonLd } from "@/components/layout/JsonLd";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" className="pt-(--header-h)">
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <Gallery />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <JsonLd />
    </>
  );
}
