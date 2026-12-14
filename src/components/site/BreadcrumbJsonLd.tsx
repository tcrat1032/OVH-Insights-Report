import { useEffect } from "react";

const SITE = "https://wulardata.com";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export default function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const serializedItems = JSON.stringify(items);

  useEffect(() => {
    const crumbs = JSON.parse(serializedItems) as BreadcrumbItem[];
    const data = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        ...crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 2,
          name: crumb.name,
          item: `${SITE}${crumb.path}`,
        })),
      ],
    };

    document.head.querySelectorAll('script[data-wd-jsonld="breadcrumb"]').forEach(el => el.remove());
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-wd-jsonld", "breadcrumb");
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);

    return () => script.remove();
  }, [serializedItems]);

  return null;
}
