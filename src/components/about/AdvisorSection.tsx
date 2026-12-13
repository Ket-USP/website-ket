import { AdvisorCard } from "./AdvisorCard";
import type { AdvisorProfile } from "./AdvisorCard";

interface AdvisorSection {
  title: string;
  advisors: AdvisorProfile[];
}

export function AdvisorSection({ title, advisors}: AdvisorSection) {
  return (
    <section aria-labelledby="advisor-title">
      <h2 id="advisor-title" className="mb-6 text-3xl font-semibold">{title}</h2>
      <div className="flex gap-10">
        {advisors.map((advisor) => (
          <AdvisorCard
            key={advisor.id}
            id={advisor.id}
            name={advisor.name}
            photo={advisor.photo}          
            description={advisor.description}
            contacts={advisor.contacts}
          />
            
          ))}
      </div>
    </section>
  );
}