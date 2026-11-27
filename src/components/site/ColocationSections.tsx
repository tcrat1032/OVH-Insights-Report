import { useEffect } from "react";
import { MapPin, Check } from "lucide-react";
import FaqAccordion from "./FaqAccordion";
import InlineLinks from "./InlineLinks";
import SlaLinkedText from "./SlaLinkedText";
import {
  COLOCATION_COMPARE, COLOCATION_FACILITIES, COLOCATION_FAQS, COLOCATION_INTRO,
  COLOCATION_OPTIONS, COLOCATION_QUOTE_HREF, COLOCATION_RESIDENCY,
} from "@/data/colocation";

const SITE = "https://wulardata.com";

export default function ColocationSections() {
  useEffect(() => {
    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Data Center & Colocation", item: `${SITE}/data-center-services` },
        { "@type": "ListItem", position: 3, name: "Server Colocation", item: `${SITE}/data-center-services/colocation` },
      ],
    };
    const faqPage = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: COLOCATION_FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    };
    document.head.querySelectorAll('script[data-wd-jsonld="colocation"]').forEach(el => el.remove());
    const scripts = [breadcrumb, faqPage].map(data => {
      const el = document.createElement("script");
      el.type = "application/ld+json";
      el.setAttribute("data-wd-jsonld", "colocation");
      el.textContent = JSON.stringify(data);
      document.head.appendChild(el);
      return el;
    });
    return () => scripts.forEach(el => el.remove());
  }, []);

  return (
    <div className="mt-12 space-y-12 max-w-3xl">
      <section>
        <h2 className="text-2xl font-bold mb-4">Colocation in Delhi NCR, Chandigarh and Kalka</h2>
        <p className="text-muted-foreground"><SlaLinkedText>{COLOCATION_INTRO}</SlaLinkedText></p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Colocation options</h2>
        <ul className="space-y-3">
          {COLOCATION_OPTIONS.map(o => (
            <li key={o.name} className="flex items-start gap-2.5 rounded-lg border bg-card p-4 text-sm">
              <Check className="h-4 w-4 text-[hsl(var(--cyan))] shrink-0 mt-0.5" />
              <span><strong>{o.name}</strong> — {o.body}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          Plans start from ₹2,500/month. Exact pricing depends on space, power and bandwidth -{" "}
          <a href={COLOCATION_QUOTE_HREF} className="font-semibold text-[hsl(var(--deep-blue))] hover:underline">request a quote</a>.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Our colocation facilities</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {COLOCATION_FACILITIES.map(f => (
            <div key={f.city} className="rounded-lg border bg-card p-5 shadow-card">
              <MapPin className="h-5 w-5 text-[hsl(var(--cyan))] mb-3" />
              <h3 className="font-bold text-lg">{f.city}</h3>
              <p className="text-xs font-semibold text-[hsl(var(--deep-blue))] mb-2">{f.region}</p>
              <p className="text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Colocation, dedicated server or VPS?</h2>
        <p className="text-muted-foreground"><InlineLinks text={COLOCATION_COMPARE} /></p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Data residency and compliance</h2>
        <p className="text-muted-foreground"><InlineLinks text={COLOCATION_RESIDENCY} /></p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
        <FaqAccordion faqs={COLOCATION_FAQS} />
      </section>
    </div>
  );
}
