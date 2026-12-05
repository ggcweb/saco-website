import { generateBreadcrumbSchema, generateFAQSchema } from "~/lib/seo-config";

/**
 * BreadcrumbList (and FAQPage, when the path has FAQs in seo-config) JSON-LD for one page.
 */
export function PageSchema({ path }: { path: string }) {
  const breadcrumb = generateBreadcrumbSchema(path);
  const faq = generateFAQSchema(path);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />}
    </>
  );
}
