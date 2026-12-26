/** IT AMC service page. Route: /it-infrastructure/amc */
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Activity, AppWindow, ArrowRight, Building2, CalendarCheck, Check, ClipboardList, Clock, FileCheck, FileText,
  Handshake, Headset, Laptop, Layers, MapPin, MessageSquareWarning, Network, PackageCheck, Server, ShieldCheck, Wrench,
} from "lucide-react";
import BreadcrumbJsonLd from "@/components/site/BreadcrumbJsonLd";
import FaqAccordion from "@/components/site/FaqAccordion";
import PublicLayout from "@/components/site/PublicLayout";
import { initAmcMotion } from "@/lib/amcMotion";
import { useSeo } from "@/lib/seo";
import "./Amc.css";

const IMG = "/images/amc";
const PATH = "/it-infrastructure/amc";
const PAGE_URL = `https://wulardata.com${PATH}`;
const OG_IMAGE = "https://wulardata.com/images/amc/amc-og.jpg";
const QUOTE = "/contact?service=AMC&category=it-infrastructure";

const strip = [
  [Handshake, "One annual contract"],
  [Server, "Hardware and software"],
  [Headset, "Remote, on-site or hybrid"],
  [FileCheck, "SLA agreed in writing"],
] as const;

const included = [
  "Scheduled preventive maintenance",
  "System health monitoring",
  "Hardware fault diagnosis and repair",
  "Application and software fault support",
  "Remote, on-site or hybrid support",
  "Optional spare parts cover",
];

const work = [
  { img: "amc-maintenance.webp", alt: "Field engineer checking network equipment with a laptop", title: "Preventive maintenance",
    text: "Planned check-ups of your hardware and software, so that wear, errors and missed updates are dealt with before they stop work. Visits and remote checks follow a calendar that you agree with us." },
  { img: "amc-monitoring.webp", alt: "Engineer checking servers from a laptop in a server room", title: "Continuous monitoring",
    text: "We keep watch on the systems your business depends on. A warning sign, such as a disk filling up or a server running hot, reaches an engineer and does not wait for a user to complain." },
  { img: "amc-repair.webp", alt: "Engineer reconnecting cables on a network switch", title: "Fast fault repair",
    text: "Whether the fault is in the hardware or in an application, our engineers take ownership of it and fix it in the shortest possible time, in line with the SLA in your contract." },
];

const covered = [
  { icon: Server, title: "Servers and storage", text: "Physical servers and storage units: health checks, disk and memory faults, firmware and capacity." },
  { icon: Network, title: "Network switches", text: "The switches and cabling that connect your office, including port faults and slow connections." },
  { icon: ShieldCheck, title: "Firewalls", text: "Firmware updates, rule reviews and fault support for the devices that guard your network." },
  { icon: Laptop, title: "Laptops and desktops", text: "Everyday support for your staff: slow machines, failed parts, operating system problems and updates." },
  { icon: Layers, title: "Virtual machines", text: "Virtual servers and the hosts they run on, kept updated, balanced and with room to grow." },
  { icon: AppWindow, title: "Business applications", text: "Fault support for the software you list in the contract, working with its vendor where needed." },
];

const checks = [
  ["Hardware health", "Disks, memory, power supplies, fans and temperature"],
  ["Updates", "Operating system, firmware and security updates that are due"],
  ["Capacity", "Storage, memory and processor use, with early warning of limits"],
  ["Error logs", "Repeated warnings that point to a fault on its way"],
  ["Network", "Ports, links and devices that are dropping or slowing traffic"],
  ["Records", "Your asset list, brought up to date after every change"],
];

const signs = [
  "The same faults keep coming back after they are fixed",
  "Nobody is sure which devices are out of warranty",
  "Staff lose working hours waiting for a technician",
  "Repair bills arrive without warning",
  "Updates are put off because no one owns them",
  "Only one person knows how your systems are set up",
];

const inHouse = [
  "Salaries, hiring and training to budget for",
  "Skills limited to the people you employ",
  "Cover gaps during leave and resignations",
  "Separate vendors to chase for each device",
];

const withAmc = [
  "One annual contract, planned in advance",
  "Server, network, cloud and application skills in one team",
  "A support team that does not depend on one person",
  "One partner accountable for the whole setup",
];

const options = [
  { icon: Headset, title: "Remote AMC", text: "Troubleshooting, routine system checks, updates and technical guidance, all handled remotely.", best: "Businesses that mostly need remote help" },
  { icon: Building2, title: "On-site AMC", text: "Planned engineer visits and hands-on support for the computers and network equipment in your contract.", best: "Offices that need an engineer in person" },
  { icon: Layers, title: "Hybrid AMC", text: "Remote support for everyday issues, with scheduled or SLA-based visits when hands-on work is needed.", best: "Larger or mixed IT setups" },
];

const steps = [
  { icon: ClipboardList, title: "Review", text: "We list your equipment and software, check their condition and note what matters most to your business." },
  { icon: Handshake, title: "Agree", text: "You get a written proposal with the scope, the SLA and the annual price. Nothing starts until you approve it." },
  { icon: Activity, title: "Maintain", text: "Scheduled maintenance and monitoring begin, with remote support and engineer visits as your contract sets out." },
  { icon: Wrench, title: "Fix and improve", text: "Faults are repaired as they arise, and we advise you on what to upgrade as your business grows." },
];

const contract = [
  { icon: ClipboardList, title: "Asset list", text: "The equipment, software, users and sites that are covered, along with anything that is not." },
  { icon: CalendarCheck, title: "Maintenance calendar", text: "What we check, and how often we check it." },
  { icon: MessageSquareWarning, title: "Support and escalation", text: "Support hours, how to report a fault, response targets and who to escalate to." },
  { icon: FileText, title: "Parts and reporting", text: "Whether you have chosen spare parts cover, and the maintenance records you will receive." },
];

const fits = [
  { title: "Businesses without an IT team", text: "Get a working IT function without having to recruit, train and retain one of your own." },
  { title: "IT teams that are stretched", text: "Hand over routine maintenance and repairs so that your own people can work on new projects." },
  { title: "Growing offices", text: "Keep systems stable as you add people, devices and locations, with a contract that can grow with you." },
];

const areas = ["Delhi", "Noida", "Greater Noida", "Gurugram", "Faridabad", "Ghaziabad", "Chandigarh", "Mohali", "Panchkula", "Zirakpur"];

const faqs = [
  { q: "What is an IT AMC?", a: "An IT AMC is an annual maintenance contract. For an agreed yearly price, WularData looks after your IT equipment and software: regular maintenance, monitoring, and repair when something goes wrong." },
  { q: "Does the AMC cover software as well as hardware?", a: "Yes. Faults can come from a device or from an application, so the contract can cover both. The exact systems covered are listed in your agreement." },
  { q: "Are spare parts included in the AMC?", a: "Spare parts cover is optional. You can add it to your AMC when you sign up. Without it, our engineers still diagnose the fault, and any part you need is quoted for your approval before it is replaced." },
  { q: "How quickly will a fault be fixed?", a: "We work to restore service in the shortest possible time. Response and resolution targets are set in your SLA, based on how critical each system is to you." },
  { q: "Where do you provide on-site IT support?", a: "Our engineers visit sites across Delhi NCR, including Noida, Gurugram, Faridabad and Ghaziabad, and across Chandigarh Tricity, including Mohali and Panchkula. Remote support does not depend on your location." },
  { q: "Can you maintain equipment we bought elsewhere?", a: "Yes. We review your existing equipment first and tell you plainly if any device cannot be covered." },
  { q: "How is an AMC different from calling a technician when something breaks?", a: "A call-out fixes one fault after it has already stopped your work. An AMC adds planned maintenance and monitoring to prevent faults, and gives you a team that already knows your setup when one does happen." },
  { q: "Can we add devices during the contract year?", a: "Yes. As you add equipment or open an office, we update the asset list and agree any change in price with you in writing." },
  { q: "How much does an IT AMC cost?", a: "It depends on the number and type of systems, the support hours, the SLA and whether you add spare parts cover. Tell us what you are running and we will send a tailored proposal in rupees." },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "IT AMC Services",
      serviceType: "IT Annual Maintenance Contract",
      url: PAGE_URL,
      image: OG_IMAGE,
      description: "Annual maintenance contracts for business IT: preventive maintenance, monitoring and fault repair for hardware and software.",
      provider: { "@type": "Organization", name: "WularData", legalName: "Wular Data Lake Private Limited", url: "https://wulardata.com", telephone: "+91-9899313188" },
      areaServed: areas.map((name) => ({ "@type": "City", name })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const Tick = ({ light = false }) => <Check aria-hidden className={`h-4 w-4 shrink-0 mt-0.5 ${light ? "text-green-bright" : "text-green"}`} />;
const Photo = ({ name, alt, w = 1200, h = 800, className = "" }: { name: string; alt: string; w?: number; h?: number; className?: string }) => (
  <div className={`photo ${className}`}><img src={`${IMG}/${name}`} alt={alt} width={w} height={h} loading="lazy" decoding="async" className="w-full h-auto" /></div>
);
const A = ({ to, children }: { to: string; children: string }) => <Link to={to} className="font-semibold text-[hsl(var(--deep-blue))] hover:underline">{children}</Link>;
const tile = ["bg-[hsl(211_95%_37%/0.08)] text-[hsl(var(--deep-blue))]", "bg-green-soft text-green", "bg-[hsl(28_100%_51%/0.12)] text-[hsl(24_100%_38%)]"];

export default function Amc() {
  const root = useRef<HTMLDivElement>(null);
  useSeo({
    title: "IT AMC Services in Delhi NCR & Chandigarh | WularData",
    description: "IT AMC services from WularData: preventive maintenance, monitoring and fault repair for servers, networks and PCs in Delhi NCR and Chandigarh. Get a quote.",
    path: PATH,
    image: OG_IMAGE,
  });
  useEffect(() => window.scrollTo(0, 0), []);
  useEffect(() => (root.current ? initAmcMotion(root.current) : undefined), []);

  return (
    <PublicLayout>
      <BreadcrumbJsonLd items={[
        { name: "IT Support & Consulting", path: "/it-infrastructure" },
        { name: "AMC", path: PATH },
      ]} />
      <div ref={root} className="amc overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        <section className="bg-gradient-hero text-white">
          <div className="container-wd py-14 md:py-20 grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-12 items-center">
            <div className="enter">
              <nav aria-label="Breadcrumb" className="text-xs text-white/70 mb-4 flex flex-wrap items-center gap-2">
                <Link to="/" className="hover:text-white">Home</Link>
                <span>/</span>
                <Link to="/it-infrastructure" className="hover:text-white">IT Support &amp; Consulting</Link>
                <span>/</span>
                <span aria-current="page">AMC</span>
              </nav>
              <p className="eyebrow !text-[hsl(99_55%_62%)] mb-2">Annual Maintenance Contract</p>
              <h1 className="text-3xl md:text-5xl font-extrabold mb-4">IT AMC services that keep your business running</h1>
              <p className="text-white/85 md:text-lg mb-7">
                Regular maintenance, monitoring and fault repair for your hardware and software, under one cost-effective
                annual contract. On-site engineers across Delhi NCR and Chandigarh Tricity.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to={QUOTE} className="btn-cta">Request a quote <ArrowRight className="h-4 w-4" /></Link>
                <a href="tel:+919899313188" className="btn-outline-light">Call +91 9899313188</a>
              </div>
            </div>
            <div className="relative enter">
              <div className="hero-photo overflow-hidden rounded-lg border border-white/15">
                <img src={`${IMG}/amc-hero-photo.webp`} width={1200} height={900} fetchPriority="high"
                  alt="IT engineer with a laptop checking cables at a server rack" className="w-full h-auto" />
              </div>
              <div aria-hidden className="float absolute -bottom-5 left-4 rounded-lg bg-white text-foreground shadow-elevated px-4 py-3 flex items-center gap-3 text-sm font-semibold">
                <span className="pulse h-2.5 w-2.5 rounded-full bg-[hsl(var(--amc-green))]" />Health check complete
              </div>
              <div aria-hidden className="float late absolute -top-5 right-4 hidden sm:block rounded-lg bg-white shadow-elevated px-4 py-3">
                <svg viewBox="0 0 150 34" className="w-36 h-8"><path className="beat" d="M0 18H40l7-12 10 24 9-18 5 6h22l6-10 9 18 7-8h35" fill="none" stroke="hsl(103 90% 28%)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" /></svg>
              </div>
            </div>
          </div>
          <div className="rule" />
        </section>

        <section className="border-b">
          <ul className="container-wd py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {strip.map(([Icon, t], i) => (
              <li key={t} data-reveal className="flex items-center gap-3 text-sm font-semibold">
                <span className={`h-10 w-10 rounded-md flex items-center justify-center shrink-0 ${tile[i % 3]}`}><Icon className="h-5 w-5" /></span>{t}
              </li>
            ))}
          </ul>
        </section>

        <section className="section">
          <div className="container-wd grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2" data-reveal>
              <span className="label">What is an IT AMC?</span>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Your business runs on IT. Keep it healthy.</h2>
              <div className="mb-10 space-y-4 max-w-3xl text-muted-foreground">
                <p>
                  IT systems are the backbone of any business today. Billing, email, customer records and the apps your
                  team opens every morning all depend on them. For daily work to run smoothly, that technology has to be
                  stable, reliable and able to scale, and that takes regular maintenance and monitoring.
                </p>
                <p>
                  An IT annual maintenance contract, or AMC, puts that work on a schedule. For an agreed yearly price, a
                  technical team checks your systems, keeps them updated, watches for early signs of trouble and repairs
                  faults when they happen.
                </p>
                <p>
                  You can hire an internal team to do this, or rely on a versatile technology partner. With a WularData
                  AMC, you put our technology skills to work on keeping your equipment healthy and running, at a cost you
                  can plan for.
                </p>
              </div>
              <h2 className="text-2xl font-bold mb-6">What's included in our IT AMC</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {included.map((x) => <li key={x} className="lift flex items-start gap-2.5 rounded-lg border bg-card p-4 text-sm"><Tick />{x}</li>)}
              </ul>
            </div>
            <aside data-reveal="right" className="rounded-lg border bg-secondary overflow-hidden h-fit">
              <Photo name="amc-helpdesk.webp" alt="IT support team with headsets working together at computer screens" />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="h-5 w-5 text-green" />
                  <h2 className="text-lg font-bold">Talk to an engineer</h2>
                </div>
                <p className="text-sm text-muted-foreground mb-5">Tell us what you are running today and we will send a tailored AMC proposal, priced in rupees.</p>
                <Link to={QUOTE} className="btn-primary-solid !py-2.5">Request a quote <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </aside>
          </div>
        </section>

        <section className="section bg-secondary">
          <div className="container-wd">
            <span className="label">Maintain, monitor, repair</span>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">How an AMC keeps you running</h2>
            <p className="text-muted-foreground mb-8 max-w-3xl">Most of the work happens before anything breaks. When something does, you already have a team on it.</p>
            <div className="grid md:grid-cols-3 gap-6">
              {work.map((w) => (
                <article key={w.title} data-reveal className="h-full">
                  <div className="lift h-full rounded-lg bg-white border shadow-card overflow-hidden">
                    <Photo name={w.img} alt={w.alt} />
                    <div className="p-6"><h3 className="text-lg font-bold mb-2">{w.title}</h3><p className="text-sm text-muted-foreground">{w.text}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-wd">
            <div className="grid lg:grid-cols-2 gap-10 items-center mb-12">
              <div data-reveal="left"><Photo name="amc-coverage.webp" alt="Engineer with a laptop beside racks of servers" className="rounded-lg" /></div>
              <div data-reveal="right">
                <span className="label">What we cover</span>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">One contract for your whole IT setup</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Problems rarely stay in one box. A slow application may be a failing disk, and a dropped connection may be a switch. With one partner looking after everything, nobody passes the problem along.</p>
                  <p>Choose what you want covered, from a single server room to every device in the office. Your contract lists each item, so you always know what is included.</p>
                  <p>Need more than maintenance? See our <A to="/it-infrastructure/it-managed-services">IT managed services</A>, <A to="/it-infrastructure/hardware-support">hardware support</A> and <A to="/data-center-services/backup-and-dr">backup and disaster recovery</A>.</p>
                </div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {covered.map(({ icon: Icon, title, text }, i) => (
                <div key={title} data-reveal>
                  <div className="lift h-full rounded-lg border bg-card p-6">
                    <div className={`h-11 w-11 rounded-md flex items-center justify-center mb-4 ${tile[i % 3]}`}><Icon className="h-6 w-6" /></div>
                    <h3 className="font-bold mb-2">{title}</h3>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-green-soft">
          <div className="container-wd grid lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-10">
            <div data-reveal="left">
              <span className="label">Preventive maintenance checklist</span>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">What we look at in a maintenance check</h2>
              <p className="text-muted-foreground mb-4">Small problems leave signs before they become outages. A regular check finds them while they are still quick and cheap to put right.</p>
              <p className="text-muted-foreground">The checks that apply to you, and how often we carry them out, are set in your maintenance calendar.</p>
            </div>
            <dl className="grid sm:grid-cols-2 gap-x-8">
              {checks.map(([t, d]) => (
                <div key={t} data-reveal className="flex gap-3 py-4 border-t border-[hsl(103_40%_78%)]">
                  <Tick /><div><dt className="font-bold">{t}</dt><dd className="text-sm text-muted-foreground">{d}</dd></div>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section">
          <div className="container-wd">
            <span className="label">Compare</span>
            <h2 className="text-2xl md:text-3xl font-bold mb-8">In-house IT team or WularData AMC?</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-14">
              <div data-reveal="left" className="rounded-lg border bg-card p-6 md:p-8">
                <h3 className="font-bold text-lg mb-4">Hiring your own team</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {inHouse.map((x) => <li key={x} className="flex items-start gap-2.5"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-muted-foreground/50 shrink-0" />{x}</li>)}
                </ul>
              </div>
              <div data-reveal="right" className="rounded-lg bg-close text-white p-6 md:p-8 shadow-card">
                <h3 className="font-bold text-lg mb-4">WularData AMC</h3>
                <ul className="space-y-3 text-sm text-white/90">{withAmc.map((x) => <li key={x} className="flex items-start gap-2.5"><Tick light />{x}</li>)}</ul>
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-6">Six signs you need an IT maintenance contract</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
              {signs.map((x) => <li key={x} data-reveal className="flex items-start gap-3 border-l-4 border-[hsl(var(--cyan))] pl-4 py-1">{x}</li>)}
            </ul>
          </div>
        </section>

        <section className="section bg-secondary">
          <div className="container-wd">
            <span className="label">AMC options</span>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Choose the AMC that suits you</h2>
            <p className="text-muted-foreground mb-8 max-w-3xl">Not every business needs the same cover. We shape each contract around your setup and how you work.</p>
            <div className="grid md:grid-cols-3 gap-6">
              {options.map(({ icon: Icon, title, text, best }, i) => (
                <div key={title} data-reveal>
                  <div className="lift h-full rounded-lg border bg-card p-6 shadow-card flex flex-col">
                    <div className={`h-11 w-11 rounded-md flex items-center justify-center mb-4 ${tile[i % 3]}`}><Icon className="h-6 w-6" /></div>
                    <h3 className="text-lg font-bold mb-2">{title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{text}</p>
                    <p className="mt-auto pt-4 border-t text-sm"><span className="font-semibold">Best for:</span> {best}</p>
                  </div>
                </div>
              ))}
            </div>
            <div data-reveal className="mt-6 rounded-lg bg-green-brand text-white overflow-hidden grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
              <div className="p-6 md:p-10">
                <div className="flex items-center gap-3 mb-3"><PackageCheck className="h-7 w-7 text-green-bright" /><h3 className="text-xl md:text-2xl font-bold">Optional spare parts cover</h3></div>
                <p className="text-white/90 mb-6">Add spare parts to any AMC if you want replacement hardware built into your annual price. The choice is yours when you sign up.</p>
                <div className="grid sm:grid-cols-2 gap-6 text-sm">
                  <div><h4 className="font-bold mb-1">With parts cover</h4><p className="text-white/85">The parts listed in your contract are replaced without a separate bill.</p></div>
                  <div><h4 className="font-bold mb-1">Without parts cover</h4><p className="text-white/85">We diagnose the fault and quote for any part. Nothing is replaced until you approve it.</p></div>
                </div>
              </div>
              <div className="photo min-h-[220px] relative"><img src={`${IMG}/amc-parts.webp`} alt="Technician replacing a circuit board in network equipment" width={1200} height={800} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-wd">
            <span className="label">Getting started</span>
            <h2 className="text-2xl md:text-3xl font-bold mb-8">How our IT AMC works</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} data-reveal>
                  <div className="lift h-full rounded-lg border bg-card p-6">
                    <div className={`h-11 w-11 rounded-md flex items-center justify-center mb-4 ${tile[i % 3]}`}><Icon className="h-6 w-6" /></div>
                    <h3 className="font-bold mb-2">{i + 1}. {title}</h3>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h2 className="text-2xl font-bold mt-16 mb-2">What your contract sets out</h2>
            <p className="text-muted-foreground mb-8 max-w-3xl">Everything is agreed in writing before work begins, so both sides know what to expect.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {contract.map(({ icon: Icon, title, text }) => (
                <div key={title} data-reveal className="border-t-2 border-[hsl(var(--amc-green))] pt-5">
                  <Icon className="h-6 w-6 text-green mb-3" /><h3 className="font-bold mb-2">{title}</h3><p className="text-sm text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-secondary">
          <div className="container-wd">
            <span className="label">Who it is for</span>
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Where an IT AMC fits</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {fits.map((f) => <div key={f.title} data-reveal><div className="lift h-full rounded-lg border bg-card p-6"><h3 className="font-bold mb-2">{f.title}</h3><p className="text-sm text-muted-foreground">{f.text}</p></div></div>)}
            </div>
            <div data-reveal className="mt-6 rounded-lg border bg-card p-6 md:p-8">
              <div className="flex items-start gap-2 mb-2"><MapPin className="h-5 w-5 mt-0.5 shrink-0 text-green" /><h3 className="text-lg font-bold">On-site IT support in Delhi NCR and Chandigarh Tricity</h3></div>
              <p className="text-sm text-muted-foreground max-w-3xl">Our engineers visit offices in the cities below. If your business is elsewhere, ask us about a remote AMC.</p>
              <ul className="flex flex-wrap gap-2 mt-4">{areas.map((a) => <li key={a} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-green-soft text-green">{a}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-wd max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">IT AMC: frequently asked questions</h2>
            <FaqAccordion faqs={faqs} />
          </div>
        </section>

        <section className="section bg-secondary">
          <div className="container-wd">
            <h2 className="text-2xl font-bold mb-8 text-center">Other IT support &amp; consulting</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[["IT Managed Services", "24×7 monitoring, patching and incident response.", "it-managed-services"], ["Consulting & Migration", "Cloud, datacenter and platform migrations done right.", "consulting-and-migration"], ["Hardware Support", "Repair and support for multi-vendor hardware.", "hardware-support"]].map(([t, d, s]) => (
                <Link key={s} to={`/it-infrastructure/${s}`} className="group rounded-lg bg-white p-5 shadow-card hover:shadow-elevated transition-all flex items-center justify-between gap-4">
                  <div><h3 className="font-bold">{t}</h3><p className="text-xs text-muted-foreground">{d}</p></div>
                  <ArrowRight className="h-5 w-5 text-green group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-close text-white">
          <div className="rule" />
          <div data-reveal className="container-wd py-14 md:py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Let's look at your IT maintenance needs</h2>
            <p className="text-white/85 max-w-xl mx-auto mb-7">Contact us today. We will give you our best advice and service, to the SLA your business needs.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to={QUOTE} className="btn-cta">Request a quote</Link>
              <a href="tel:+919899313188" className="btn-outline-light">Call +91 9899313188</a>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
