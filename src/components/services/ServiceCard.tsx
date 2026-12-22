import Link from "next/link";
import Icon from "@/components/ui/Icon";
import type { Service } from "@/types/service";

export default function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  return (
    <Link href={`/services/${service.id}`} className="card service-card">
      <span className="service-card__icon"><Icon name={service.icon} size={26} /></span>
      <h3 className="card__title">{service.title}</h3>
      <p className="card__text">{service.description}</p>
      {detailed && (
        <ul className="service-card__features">
          {service.features.map((f) => (
            <li key={f}><Icon name="check" size={15} className="service-card__check" /> {f}</li>
          ))}
        </ul>
      )}
      <div className="service-card__footer">
        {detailed && <span className="service-card__price">{service.price ?? "Custom quote"}</span>}
        <span className="service-card__more">Learn more <span aria-hidden>→</span></span>
      </div>
    </Link>
  );
}
