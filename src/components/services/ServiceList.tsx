import type { Service } from "@/types/service";
import ServiceCard from "./ServiceCard";
import Reveal from "@/components/animations/Reveal";

export default function ServiceList({ services, detailed = false }: { services: Service[]; detailed?: boolean }) {
  return (
    <div className="grid grid--4">
      {services.map((s, i) => (
        <Reveal key={s.id} delay={i * 100}><ServiceCard service={s} detailed={detailed} /></Reveal>
      ))}
    </div>
  );
}
