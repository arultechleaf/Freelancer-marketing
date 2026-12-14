import Icon from "@/components/ui/Icon";
import type { Service } from "@/types/service";

export default function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  return (
    <article className="card service-card">
      <span className="service-card__icon"><Icon name={service.icon} size={26} /></span>
      <h3 className="card__title">{service.title}</h3>
      <p className="card__text">{service.description}</p>
      {detailed && (
        <>
          <ul className="service-card__features">
            {service.features.map((f) => <li key={f}>✓ {f}</li>)}
          </ul>
          {service.price && <p className="service-card__price">{service.price}</p>}
        </>
      )}
    </article>
  );
}
