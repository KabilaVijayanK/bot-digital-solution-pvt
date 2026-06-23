import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export type Breadcrumb = {
  label: string;
  href?: string;
};

export function BreadcrumbList({ breadcrumbs }: { breadcrumbs: Breadcrumb[] }) {
  // Generate JSON-LD schema
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href
        ? `https://thebot.agency${crumb.href}`
        : `https://thebot.agency${breadcrumbs[0]?.href || "/"}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav className="bg-white py-3 border-b border-gray-100" aria-label="Breadcrumb">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center gap-2 text-sm">
          <Link to="/" className="text-[#7C3AED] hover:text-[#EC4899] transition">
            Home
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <div key={`${crumb.label}-${i}`} className="flex items-center gap-2">
              <ChevronRight size={16} className="text-gray-400" />
              {crumb.href ? (
                <Link to={crumb.href} className="text-[#7C3AED] hover:text-[#EC4899] transition">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gray-700 font-medium">{crumb.label}</span>
              )}
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}
