import { AmenitiesRail } from "@/components/amenities-rail";
import { amenities } from "@/lib/content";

export function Amenities() {
  return (
    <section id="experiencias" aria-labelledby="experiencias-title" className="section overflow-hidden">
      <AmenitiesRail items={amenities} />
    </section>
  );
}
