import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Servicios } from "@/components/servicios";
import { Equipo } from "@/components/equipo";
import { Galeria } from "@/components/galeria";
import { Testimonios } from "@/components/testimonios";
import { Faq } from "@/components/faq";
import { Contacto } from "@/components/contacto";
import { Footer } from "@/components/footer";
import { WspFab } from "@/components/wsp-fab";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <Servicios />
      <Equipo />
      <Galeria />
      <Testimonios />
      <Faq />
      <Contacto />
      <Footer />
      <WspFab />
    </>
  );
}
