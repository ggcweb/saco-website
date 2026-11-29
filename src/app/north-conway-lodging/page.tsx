import { type Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://www.sacoriverlodgeandsuites.com";
const bookUrl = "https://reservation.asiwebres.com/v4/RoomAvailability.aspx?id=00e22842fd1a4b53bf3d6654ca2f1b9f&lang=en&Curr=1";

export const metadata: Metadata = {
  title: "Lodging Near North Conway, NH - Motel & Suites in Conway",
  description:
    "Where to stay near North Conway, NH: Saco River Motor Lodge & Suites is a pet-friendly motel with an outdoor pool and kitchen suites, about 15 minutes from the village, Settlers Green and Cranmore.",
  alternates: { canonical: "/north-conway-lodging/" },
};

const distances: [string, string][] = [
  ["Fryeburg Fairgrounds", "about 3 miles, 7 minutes"],
  ["Kancamagus Highway (Conway end)", "about 6 miles, 13 minutes"],
  ["Settlers Green Outlet Village", "about 7 miles, 15 minutes"],
  ["North Conway village & Conway Scenic Railroad", "about 8 miles, 17 minutes"],
  ["Cranmore Mountain", "about 9 miles, 20 minutes"],
  ["Story Land, Glen", "about 14 miles, 30 minutes"],
  ["Jackson village", "about 16 miles, 32 minutes"],
  ["Attitash, Bartlett", "about 17 miles, 35 minutes"],
  ["Wildcat Mountain", "about 26 miles, 47 minutes"],
  ["Mt Washington Auto Road", "about 28 miles, 50 minutes"],
];

const faqs = [
  {
    q: "How far is Saco River Motor Lodge from North Conway?",
    a: "About 8 miles, or roughly 15 to 20 minutes by car, to North Conway village. Settlers Green Outlet Village is about 7 miles away.",
  },
  {
    q: "Is Saco River Motor Lodge pet friendly?",
    a: "Yes. Up to 2 dogs are welcome per room or suite. Dogs must be leashed, can't be left unattended in rooms, and aren't allowed in the pool area.",
  },
  {
    q: "Do you have rooms with kitchens near North Conway?",
    a: "Yes. Our 2 and 3 bedroom suites have full kitchens, which makes them a good fit for families, ski groups and longer stays.",
  },
  {
    q: "Does the motel have a pool?",
    a: "Yes, a large outdoor pool (open in summer) with a playground, picnic area, grills and fire pits next to it, plus direct access to the Saco River.",
  },
  {
    q: "Is this a good place to stay for skiing?",
    a: "Yes. We're about 20 minutes from Cranmore and offer ski packages with Attitash, Wildcat, Cranmore and Shawnee Peak. Call 603-447-3720 for details.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Lodging Near North Conway", item: `${siteUrl}/north-conway-lodging/` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function NorthConwayLodging() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative py-24 bg-ocean-deep text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="heading-display mb-4 animate-fade-in-up">Lodging Near North Conway, NH</h1>
          <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            A quiet, family-run motel and suites on the Saco River, 15 minutes from the village
          </p>
        </div>
      </section>

      <section className="py-16 px-4 container mx-auto max-w-4xl">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            Most people planning a trip to the Mount Washington Valley search for hotels in North Conway. Saco River Motor Lodge
            &amp; Suites sits just down Route 302 in Center Conway, on the banks of the Saco River: close enough to reach the
            village, the outlets and the ski areas in a few minutes, and far enough out that evenings are quiet, the parking is
            right at your door, and the kids have a pool, a playground and a soccer field to run around in.
          </p>
          <p>
            Rooms range from king rooms and double rooms to 2 and 3 bedroom suites with full kitchens. Every room has air
            conditioning, cable TV and free WiFi, and we&apos;re a pet-friendly motel, so the dog can come too.
          </p>
        </div>

        <h2 className="heading-section text-ocean-deep mt-14 mb-6">How far is everything?</h2>
        <table className="w-full text-left border-collapse">
          <tbody>
            {distances.map(([place, d]) => (
              <tr key={place} className="border-b border-secondary">
                <td className="py-3 pr-4 font-semibold text-ocean-deep">{place}</td>
                <td className="py-3 text-muted-foreground">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-sm text-muted-foreground">Approximate driving distances and times from 2626 E Main St, Center Conway.</p>

        <h2 className="heading-section text-ocean-deep mt-14 mb-6">A place to stay for every season</h2>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <div>
            <h3 className="text-xl font-semibold text-ocean-deep mb-2">Winter: ski lodging near Cranmore and Attitash</h3>
            <p>
              Cranmore is about 20 minutes away and Attitash about 35. Ask about our{" "}
              <Link href="/AreaActivities/Cranmore" className="text-ocean-deep underline">ski packages</Link> with Attitash,
              Wildcat, Cranmore and Shawnee Peak, and book a kitchen suite so the whole group can cook after a day on the mountain.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-ocean-deep mb-2">Summer: Story Land, the river and the pool</h3>
            <p>
              Spend the day at <Link href="/AreaActivities/Storyland" className="text-ocean-deep underline">Story Land</Link>{" "}
              in Glen, then come back for a swim, a cookout and{" "}
              <Link href="/AreaActivities/Kayak" className="text-ocean-deep underline">kayaking or tubing on the Saco River</Link>{" "}
              right next to the property.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-ocean-deep mb-2">Fall: foliage and the Fryeburg Fair</h3>
            <p>
              The Kancamagus Highway, one of New England&apos;s best{" "}
              <Link href="/AreaActivities/Foliage" className="text-ocean-deep underline">fall foliage drives</Link>, starts
              about 13 minutes away, and we&apos;re about 3 miles from the{" "}
              <Link href="/AreaActivities/Fair" className="text-ocean-deep underline">Fryeburg Fair</Link> in October.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-ocean-deep mb-2">Any time: shopping, dining and Mount Washington</h3>
            <p>
              <Link href="/AreaActivities/SettlersGreen" className="text-ocean-deep underline">Settlers Green</Link>&apos;s
              tax-free outlets are 15 minutes away, North Conway has dozens of{" "}
              <Link href="/AreaActivities/Dining" className="text-ocean-deep underline">restaurants</Link>, and{" "}
              <Link href="/AreaActivities/MtWashington" className="text-ocean-deep underline">Mount Washington</Link> and the{" "}
              <Link href="/AreaActivities/Hiking" className="text-ocean-deep underline">White Mountains trails</Link> make an
              easy day trip.
            </p>
          </div>
        </div>

        <h2 className="heading-section text-ocean-deep mt-14 mb-6">Frequently asked questions</h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="text-lg font-semibold text-ocean-deep">{f.q}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center space-y-4">
          <a href={bookUrl} target="_blank" rel="noopener noreferrer" className="btn-red inline-block">
            Check Availability
          </a>
          <p className="text-muted-foreground">
            Or call us at <a href="tel:603-447-3720" className="text-ocean-deep font-semibold">603-447-3720</a>.{" "}
            <Link href="/RoomsandSuites" className="text-ocean-deep underline">See rooms &amp; suites</Link>.
          </p>
          <p className="text-sm text-muted-foreground">
            Want to stay right in North Conway, next to Settlers Green? Try our sister property,{" "}
            <a href="https://merrillfarminn.com/" className="text-ocean-deep underline">Merrill Farm Inn</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
