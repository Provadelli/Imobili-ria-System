import { SiteHeader } from "@/components/site-header";
import { Motion } from "@/components/motion";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Facts } from "@/components/sections/facts";
import { Properties } from "@/components/sections/properties";
import { Plan } from "@/components/sections/plan";
import { Amenities } from "@/components/sections/amenities";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Location } from "@/components/sections/location";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader overHero />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <Facts />
        <Properties />
        <Plan />
        <Amenities />
        <About />
        <Services />
        <Location />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
