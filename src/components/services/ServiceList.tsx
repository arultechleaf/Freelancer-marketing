import type { Service } from "@/types/service";
import ServiceCard from "./ServiceCard";
import MobileSlider from "@/components/ui/MobileSlider";

export default function ServiceList({ services, detailed = false }: { services: Service[]; detailed?: boolean }) {
  return (
    <MobileSlider label="Services">
      {services.map((s) => (
        <ServiceCard key={s.id} service={s} detailed={detailed} />
      ))}
    </MobileSlider>
  );
}
