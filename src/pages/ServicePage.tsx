import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import SlaLinkedText from "@/components/site/SlaLinkedText";
import NotFound from "./NotFound";
import PublicLayout from "@/components/site/PublicLayout";
import BreadcrumbJsonLd from "@/components/site/BreadcrumbJsonLd";
import CTABand from "@/components/site/CTABand";
import { PILLARS } from "@/data/services";
import { SERVICE_DETAILS } from "@/data/serviceDetails";
import FaqAccordion from "@/components/site/FaqAccordion";
import InlineLinks from "@/components/site/InlineLinks";
import ColocationSections from "@/components/site/ColocationSections";
import { COLOCATION_SEO } from "@/data/colocation";
import { useSeo } from "@/lib/seo";
import { formatCmsPrice, useCmsPlans, useCmsServices } from "@/lib/cms";
import { ArrowRight, Check, Clock } from "lucide-react";


/**
 * Generic SEO-friendly page for any service that does not (yet) have a
 * hand-built page. Route: /:pillarSlug/:serviceSlug
 */
const ServicePage = () => {
  const { pillarSlug, serviceSlug } = useParams();
  const pillar = PILLARS.find((p) => p.slug === pillarSlug);
  const fallbackService = pillar?.services.find((s) => s.slug === serviceSlug);
  const { data: cmsServices = [] } = useCmsServices();
  const { data: cmsPlans = [] } = useCmsPlans();
  const cmsService = cmsServices.find(item => item.pillar_slug === pillarSlug && item.slug === serviceSlug);
  const service = fallbackService ? { ...fallbackService, ...(cmsService ? { name: cmsService.name, shortDesc: cmsService.short_description, longDesc: cmsService.long_description, features: Array.isArray(cmsService.features) ? cmsService.features.filter((item): item is string => typeof item === "string") : fallbackService.features } : {}) } : undefined;
  const managedPlans = cmsService ? cmsPlans.filter(plan => plan.service_id === cmsService.id) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pillarSlug, serviceSlug]);

  const isColocation = pillarSlug === "data-center-services" && serviceSlug === "colocation";
  useSeo({
    title: !service ? "Page not found | WularData" : isColocation ? COLOCATION_SEO.title : `${service.name} | ${pillar!.name} | WularData`,
    description: !service ? undefined : isColocation ? COLOCATION_SEO.description : service.longDesc.slice(0, 155),
    path: `/${pillarSlug}/${serviceSlug}`,
  });

  if (!pillar || !service) return <NotFound />;

  const Icon = service.icon;
  const detail = SERVICE_DETAILS[`${pillar.slug}/${service.slug}`];


  return (
    <PublicLayout>
      {!isColocation && (
        <BreadcrumbJsonLd items={[
          { name: pillar.name, path: `/${pillar.slug}` },
          { name: service.name, path: `/${pillar.slug}/${service.slug}` },
        ]} />
      )}
      <section className="bg-gradient-hero text-white">
        <div className="container-wd py-16 md:py-20">
          <nav className="text-xs text-white/70 mb-4 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[hsl(var(--cyan))]">Home</Link>
            <span>/</span>
            <Link to={`/${pillar.slug}`} className="hover:text-[hsl(var(--cyan))]">{pillar.name}</Link>
            <span>/</span>
            <span>{service.name}</span>
          </nav>
          <div className="flex items-start gap-5 max-w-3xl">
            <div className="h-14 w-14 rounded-md bg-white/10 flex items-center justify-center shrink-0">
              <Icon className="h-7 w-7 text-[hsl(var(--cyan))]" />
            </div>
            <div>
              <p className="eyebrow text-[hsl(var(--cyan))] mb-2">{pillar.name}</p>
              <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{service.name}</h1>
              <p className="text-white/85 md:text-lg"><SlaLinkedText>{service.longDesc}</SlaLinkedText></p>
              {service.startingPrice && (
                <p className="mt-4 text-sm text-white/80">
                  Starting at <span className="text-xl font-bold text-[hsl(var(--cyan))]">{service.startingPrice}</span>/mo
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-wd grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {detail && (
              <div className="mb-10 space-y-4 max-w-3xl">
                {detail.overview.map((p) => (
                  <p key={p.slice(0, 24)} className="text-muted-foreground"><SlaLinkedText>{p}</SlaLinkedText></p>
                ))}
              </div>
            )}
            <h2 className="text-2xl font-bold mb-6">What's included</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 rounded-lg border bg-card p-4 text-sm">
                  <Check className="h-4 w-4 text-[hsl(var(--cyan))] shrink-0 mt-0.5" />
                  <SlaLinkedText>{f}</SlaLinkedText>
                </li>
              ))}
            </ul>
            {isColocation && <ColocationSections />}
          </div>

          <aside className="rounded-lg border bg-secondary p-6 h-fit">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="h-5 w-5 text-[hsl(var(--deep-blue))]" />
              <h2 className="text-lg font-bold">Talk to an engineer</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-5">
              Tell us what you are running today and we will send a tailored proposal for {service.name},
              priced in rupees with no per-request surprises.
            </p>
            <Link
              to={`/contact?service=${encodeURIComponent(service.name)}&category=${encodeURIComponent(pillar.slug)}`}
              className="btn-primary-solid inline-flex items-center gap-2 !py-2.5"
            >
              Request a quote <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </section>

      {(managedPlans.length > 0 || detail?.plans) && (
        <section className="section bg-secondary">
          <div className="container-wd">
            <h2 className="text-2xl font-bold mb-2">{detail?.plans?.heading || `${service.name} plans`}</h2>
            {detail?.plans?.note && (
              <p className="text-sm text-muted-foreground mb-8 max-w-3xl">{detail.plans.note}</p>
            )}
            <div className="grid md:grid-cols-3 gap-4">
              {(managedPlans.length ? managedPlans.map(plan => ({ name: plan.name, price: formatCmsPrice(plan), billing: `/ ${plan.billing_period}`, specs: Array.isArray(plan.specifications) ? plan.specifications.filter((item): item is string => typeof item === "string") : [] })) : detail?.plans?.items || []).map((plan) => (
                <div key={plan.name} className="rounded-lg bg-white p-6 shadow-card flex flex-col">
                  <h3 className="font-bold text-lg">{plan.name}</h3>
                  <p className="mt-2">
                    <span className="text-2xl font-extrabold text-[hsl(var(--deep-blue))]">{plan.price}</span>{" "}
                    <span className="text-xs text-muted-foreground">{plan.billing}</span>
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {plan.specs.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-[hsl(var(--cyan))] shrink-0 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {detail?.useCases && (
        <section className="section">
          <div className="container-wd">
            <h2 className="text-2xl font-bold mb-8">Where this fits</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {detail.useCases.map((u) => (
                <div key={u.heading} className="rounded-lg border bg-card p-6">
                  <h3 className="font-bold mb-2">{u.heading}</h3>
                  <p className="text-sm text-muted-foreground">{u.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {detail?.faqs && (
        <section className="section bg-secondary">
          <div className="container-wd max-w-3xl">
            <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
            <FaqAccordion faqs={detail.faqs} />
          </div>
        </section>
      )}


      <section className="section bg-secondary">
        <div className="container-wd">
          <h2 className="text-2xl font-bold mb-8 text-center">Other {pillar.name.toLowerCase()}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pillar.services.filter((s) => s.slug !== service.slug).map((s) => (
              <Link
                key={s.slug}
                to={`/${pillar.slug}/${s.slug}`}
                className="group rounded-lg bg-white p-5 shadow-card hover:shadow-elevated transition-all flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold">{s.name}</h3>
                  <p className="text-xs text-muted-foreground">{s.shortDesc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-[hsl(var(--deep-blue))] group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {detail?.related && (
        <section className="section">
          <div className="container-wd max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">{detail.related.heading}</h2>
            <p className="text-muted-foreground">
              <InlineLinks text={detail.related.body} />
            </p>
          </div>
        </section>
      )}

      <CTABand />
    </PublicLayout>
  );
};

export default ServicePage;
