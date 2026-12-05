import Link from "next/link";
import { faqs } from "~/lib/seo-config";

export const bookUrl =
  "https://reservation.asiwebres.com/v4/RoomAvailability.aspx?id=00e22842fd1a4b53bf3d6654ca2f1b9f&lang=en&Curr=1";

/** A titled block of guide copy for the area pages. */
export function GuideSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="w-full max-w-3xl text-left">
      <h2 className="heading-section text-ocean-deep mb-4">{title}</h2>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

/** Visible FAQ list; the same entries feed the FAQPage JSON-LD via PageSchema. */
export function GuideFaqs({ path }: { path: string }) {
  const items = faqs[path];
  if (!items?.length) return null;
  return (
    <div className="w-full max-w-3xl text-left">
      <h2 className="heading-section text-ocean-deep mb-6">Frequently asked questions</h2>
      <div className="space-y-6">
        {items.map((f) => (
          <div key={f.question}>
            <h3 className="text-lg font-semibold text-ocean-deep">{f.question}</h3>
            <p className="text-muted-foreground leading-relaxed">{f.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Booking call to action shared by the area pages. */
export function GuideBooking() {
  return (
    <div className="w-full max-w-3xl text-center space-y-4">
      <a href={bookUrl} target="_blank" rel="noopener noreferrer" className="btn-red inline-block">
        Check Availability
      </a>
      <p className="text-muted-foreground">
        Or call us at <a href="tel:603-447-3720" className="text-ocean-deep font-semibold">603-447-3720</a>.{" "}
        <Link href="/RoomsandSuites" className="text-ocean-deep underline">See rooms &amp; suites</Link>.
      </p>
    </div>
  );
}

export const linkClass = "text-ocean-deep font-semibold underline";
