import { type Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageSchema } from "~/app/_components/PageSchema";
import { GuideFaqs, GuideBooking, linkClass } from "~/app/_components/GuideSection";
import sacoCanoe from "~/static/Pictures/SummerFun/saco-river-canoe.jpg";

/**
 * Guide for the generic "saco river" search (informational intent). Replaces the old
 * /AreaActivities/Kayak/ page, which now 301s here (public/.htaccess).
 * Sources (checked Dec 2026): Town of Conway / visitmwv.com river info, Saco River Recreational
 * Council rules, Maine Trail Finder, USGS gauge 01064500, outfitter trip descriptions.
 */

const PATH = "/saco-river/";
const siteUrl = "https://www.sacoriverlodgeandsuites.com";
const title = "Saco River Guide: Tubing, Canoeing & Access in Conway, NH";
const description =
  "A local guide to the Saco River in Conway, NH and Fryeburg, ME: where to tube, canoe and kayak, public beaches and access points, trip lengths, outfitters, rules and water levels.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PATH,
    siteName: "Saco River Motor Lodge & Suites",
    title,
    description,
    images: [{ url: "/logo.png", width: 800, height: 600, alt: "Saco River Motor Lodge & Suites" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/logo.png"] },
};

const facts: [string, string][] = [
  ["Length", "About 136 miles"],
  ["Source", "Saco Lake, at the top of Crawford Notch, NH (about 1,900 ft)"],
  ["Mouth", "Saco Bay on the Atlantic, between Saco and Biddeford, Maine"],
  ["Best for", "Tubing, canoeing, kayaking and swimming off sandy beaches"],
  ["Water level gauge", "USGS 01064500, Saco River near Conway, NH"],
  ["Big rules", "No glass on the river or beaches; carry out all trash"],
];

const trips: { name: string; length: string; bestFor: string; note: string }[] = [
  {
    name: "Quick float near Saco Bound (Center Conway)",
    length: "About 1 mile · about 1 hour",
    bestFor: "Young kids, first-timers",
    note: "The short tube float outfitters run right around Center Conway, a few minutes from the lodge.",
  },
  {
    name: "Redstone to Center Conway",
    length: "About 4 hours on a tube",
    bestFor: "A long, lazy day",
    note: "Mostly smooth water with a few small riffles; ends in Center Conway.",
  },
  {
    name: "Center Conway to Weston's Beach (Fryeburg, ME)",
    length: "About 3 hours on a tube",
    bestFor: "Families; the classic trip",
    note: "Mild current, sandy beaches and swimming holes, crossing into Maine along the way.",
  },
  {
    name: "Weston's Beach to Swan's Falls (Fryeburg, ME)",
    length: "About 3.4 miles · half day by canoe or kayak",
    bestFor: "Beginner paddlers",
    note: "Slow meanders with one easy Class I riffle, Walker's Rips. Take out above Swan's Falls dam.",
  },
  {
    name: "First Bridge (North Conway) to Davis Park (Conway)",
    length: "About 7.8 miles · half day by canoe or kayak",
    bestFor: "Paddlers only, not tubes",
    note: "No public take-out or bathrooms along the way. The town warns: don't try to tube this stretch.",
  },
  {
    name: "Swan's Falls and below (Fryeburg to Hiram, ME)",
    length: "One to several days",
    bestFor: "Canoe camping",
    note: "Long sandy-bar stretches through Maine farm country; campfires need a permit (see rules below).",
  },
];

const access: { name: string; where: string; details: string }[] = [
  {
    name: "First Bridge",
    where: "River Road, just north of North Conway village",
    details: "Canoe launch, small swimming beach, big fields for picnics, outhouse. Town of Conway charges about $20 per car to park in season.",
  },
  {
    name: "Davis Park",
    where: "West Side Road, Conway, near the Saco River Covered Bridge",
    details: "Swimming beach and the usual take-out for the First Bridge paddle. Outhouse; same in-season town parking fee.",
  },
  {
    name: "Smith-Eastman Park",
    where: "Conway",
    details: "The third Town of Conway river access, a handy put-in or take-out in Conway village.",
  },
  {
    name: "Weston's Beach",
    where: "River Road, about half a mile from downtown Fryeburg, Maine (off Route 113)",
    details: "Big sandy beach and hand-carry put-in. Free day parking, no overnight parking.",
  },
  {
    name: "Swan's Falls",
    where: "189 Swans Falls Road, Fryeburg, Maine",
    details: "Take-out above the dam, with public restrooms. Parking about $10 (free for Fryeburg residents).",
  },
];

const nearbyFun: { name: string; desc: string }[] = [
  { name: "Attitash Mountain Resort", desc: "Summer mountain coaster, alpine slide and scenic chair rides in Bartlett." },
  { name: "Cranmore Mountain Adventure Park", desc: "Mountain coaster, aerial ropes course and more, right in North Conway." },
  { name: "Alpine Adventures", desc: "Ziplines and treetop courses in Lincoln, over the Kancamagus Highway." },
  { name: "Monkey Trunks", desc: "Rope courses and ziplines for all ages in Chocorua, south of Conway on Route 16." },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${siteUrl}${PATH}#article`,
      headline: "The Saco River: tubing, canoeing and river access guide",
      description,
      url: `${siteUrl}${PATH}`,
      image: `${siteUrl}/logo.png`,
      inLanguage: "en-US",
      datePublished: "2026-12-14",
      dateModified: "2026-12-14",
      author: { "@id": `${siteUrl}/#lodging` },
      publisher: { "@id": `${siteUrl}/#lodging` },
      about: { "@id": `${siteUrl}${PATH}#river` },
    },
    {
      "@type": ["TouristDestination", "Place"],
      "@id": `${siteUrl}${PATH}#river`,
      name: "Saco River",
      description:
        "A 136-mile river that rises at Saco Lake in Crawford Notch, New Hampshire, and flows through the Mount Washington Valley and western Maine to Saco Bay; known for tubing, canoeing and sandy beaches.",
      sameAs: ["https://en.wikipedia.org/wiki/Saco_River"],
      touristType: ["Families", "Paddlers", "Tubers", "Campers"],
    },
  ],
};

export default function SacoRiverGuide() {
  return (
    <div className="min-h-screen bg-white">
      <PageSchema path={PATH} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <section className="relative py-24 bg-ocean-deep text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="heading-display mb-4 animate-fade-in-up">The Saco River: Tubing, Canoeing &amp; River Access Guide</h1>
          <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            Where to float, paddle and swim in Conway, NH and Fryeburg, ME, from a lodge on its banks
          </p>
        </div>
      </section>

      <section className="py-16 px-4 container mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              The <strong>Saco River</strong> starts as a trickle out of Saco Lake at the top of Crawford Notch, tumbles down
              through the White Mountains, then slows into wide, clear, sandy-bottomed water as it crosses the Mount Washington
              Valley and western Maine on its way to the Atlantic at Saco Bay. All told it runs about 136 miles and drains some
              1,700 square miles of forest and farmland.
            </p>
            <p>
              The stretch from North Conway through Conway and Center Conway, New Hampshire, to Fryeburg, Maine, is the part most
              people mean when they say &quot;the Saco&quot;: gentle current, sandbars to stop on, and some of the most popular
              tubing and family canoeing in New England. Saco River Motor Lodge &amp; Suites sits right on that stretch in Center
              Conway, with Saco Bound&apos;s rentals across the road, so this is the guide we give our own guests.
            </p>
          </div>
          <div className="lg:col-span-2 rounded-lg border border-secondary p-6 self-start">
            <h2 className="text-2xl font-semibold text-ocean-deep mb-4">Saco River at a glance</h2>
            <dl className="space-y-3">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm font-semibold uppercase tracking-wide text-ocean-deep/70">{k}</dt>
                  <dd className="text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="relative w-full aspect-[16/7] mt-12 rounded-lg overflow-hidden">
          <Image src={sacoCanoe} alt="Canoeing on the Saco River in Conway, New Hampshire" fill className="object-cover" />
        </div>

        <h2 className="heading-section text-ocean-deep mt-14 mb-4">Where to tube and paddle the Saco River</h2>
        <p className="text-lg leading-relaxed text-muted-foreground mb-6">
          These are the trips locals and outfitters run most, from shortest to longest. Times assume normal summer water; a tube
          moves at roughly the speed of the current, so low water means a longer day.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b-2 border-ocean-deep/30 text-ocean-deep">
                <th className="py-3 pr-4">Trip</th>
                <th className="py-3 pr-4">Length</th>
                <th className="py-3 pr-4">Best for</th>
                <th className="py-3">Good to know</th>
              </tr>
            </thead>
            <tbody>
              {trips.map((t) => (
                <tr key={t.name} className="border-b border-secondary align-top">
                  <td className="py-3 pr-4 font-semibold text-ocean-deep">{t.name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{t.length}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{t.bestFor}</td>
                  <td className="py-3 text-muted-foreground">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="heading-section text-ocean-deep mt-14 mb-4">The river, from the mountains to Maine</h2>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <div>
            <h3 className="text-xl font-semibold text-ocean-deep mb-2">Crawford Notch and Bartlett: cold, rocky, beautiful</h3>
            <p>
              Up in the notch the Saco is a steep mountain stream: great for a cold swimming hole on a hot day, not for tubes or
              boats. If you&apos;re exploring up there, our sister campground&apos;s{" "}
              <a href="https://crawfordnotchcamping.com/crawford-notch/" className={linkClass}>Crawford Notch guide</a> covers
              the waterfalls and trails.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-ocean-deep mb-2">North Conway to Conway: the classic half-day paddle</h3>
            <p>
              Below North Conway the river widens. The favorite canoe and kayak trip runs about 7.8 miles from First Bridge to
              Davis Park, past mountain views and gravel bars. It is a paddle, not a float: the Town of Conway specifically warns
              against tubing it, because there&apos;s no public take-out or restroom for 8 miles. In Conway the Swift River,
              coming down off the Kancamagus Highway, joins the Saco near the covered bridge.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-ocean-deep mb-2">Center Conway: tubing country</h3>
            <p>
              From Redstone down through Center Conway the Saco is slow, clear and mostly shallow in summer, which is
              why the tube outfitters are based here. Saco Bound, across Route 302 from the lodge, rents tubes, canoes and kayaks
              and runs the shuttles, so you can float back to your car or finish downstream and ride back.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-ocean-deep mb-2">Fryeburg, Maine: sandbars and canoe camping</h3>
            <p>
              Just over the state line the river begins long, lazy meanders through farmland, with big sandbars and Weston&apos;s
              Beach as the main gathering spot. From Swan&apos;s Falls downstream, people make multi-day canoe-camping trips,
              sleeping on the sandbars. Saco River Canoe &amp; Kayak and other Fryeburg outfitters cover this stretch.
            </p>
          </div>
        </div>

        <h2 className="heading-section text-ocean-deep mt-14 mb-6">Public access points and beaches</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {access.map((a) => (
            <div key={a.name} className="rounded-lg border border-secondary p-6">
              <h3 className="text-xl font-semibold text-ocean-deep">{a.name}</h3>
              <p className="text-sm font-semibold text-ocean-deep/70 mt-1 mb-3">{a.where}</p>
              <p className="text-muted-foreground leading-relaxed">{a.details}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Fees and rules are set by the towns and change from year to year; check on arrival. Most land along the banks is private:
          stay on public beaches and don&apos;t stop on posted property.
        </p>

        <h2 className="heading-section text-ocean-deep mt-14 mb-4">Saco River rules you need to know</h2>
        <ul className="list-disc pl-6 space-y-2 text-lg leading-relaxed text-muted-foreground">
          <li><strong>No glass</strong> on the river or the beaches. Bring drinks in cans or plastic.</li>
          <li><strong>Alcohol:</strong> Maine law bans drinking in public, including at public landings, and kegs aren&apos;t allowed on the river. Towns enforce these rules.</li>
          <li><strong>Carry it out:</strong> pack out all trash. Human and pet waste goes well away from beaches, or out with you.</li>
          <li><strong>Life jackets:</strong> children 10 and under must wear one on a boat in both New Hampshire and Maine. They&apos;re recommended, not required, for older tubers.</li>
          <li><strong>Campfires</strong> on the Maine stretch belong on sandbars only and need a donation fire permit, available in Fryeburg (Swan&apos;s Falls) and Brownfield. Fireworks are illegal on the river.</li>
        </ul>

        <h2 className="heading-section text-ocean-deep mt-14 mb-4">Water levels, safety and when to go</h2>
        <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            The Saco rises fast after heavy rain and runs high and cold in spring snowmelt. Weak swimmers and small children
            should stay off the river at high water. Check the USGS gauge for the Saco River near Conway (station 01064500), or
            simply ask your outfitter, before you go.
          </p>
          <p>
            Tubing season is really July and August, when the water is warmest and lowest; June is beautiful but chilly. Summer
            weekends get crowded, so start in the morning or pick a weekday for a quieter float. Wear water shoes, bring
            sunscreen, a hat and a dry bag for your keys and phone, and plan for no cell signal on parts of the river.
          </p>
        </div>

        <h2 className="heading-section text-ocean-deep mt-14 mb-4">Staying on the Saco River</h2>
        <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            If the river is the reason for the trip, stay on it. Saco River Motor Lodge &amp; Suites is a family-run, pet-friendly
            motel in Center Conway with the Saco right next to the property for a morning swim or an evening paddle, and Saco
            Bound&apos;s tube and canoe rentals across the road. After the river there&apos;s one of the biggest pools in the valley,
            a playground, fire pits and grills.
          </p>
          <p>
            Choose a king or double room, or a 2 to 3 bedroom suite with a full kitchen for the whole group. See our{" "}
            <Link href="/RoomsandSuites" className={linkClass}>rooms and suites</Link>, the{" "}
            <Link href="/Amenities" className={linkClass}>amenities</Link>, or our guide to{" "}
            <Link href="/north-conway-lodging" className={linkClass}>lodging near North Conway</Link>.
          </p>
        </div>

        <h2 className="heading-section text-ocean-deep mt-14 mb-4">More summer fun near the river</h2>
        <ul className="grid md:grid-cols-2 gap-4">
          {nearbyFun.map((n) => (
            <li key={n.name} className="rounded-lg bg-ocean-deep/5 p-5">
              <h3 className="font-semibold text-ocean-deep">{n.name}</h3>
              <p className="text-muted-foreground">{n.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-muted-foreground">
          Rainy day? <Link href="/AreaActivities/Storyland" className={linkClass}>Story Land</Link>,{" "}
          <Link href="/AreaActivities/Train" className={linkClass}>the Conway Scenic Railroad</Link> and the{" "}
          <Link href="/AreaActivities/SettlersGreen" className={linkClass}>Settlers Green outlets</Link> are all close by.
        </p>

        <div className="mt-14 flex flex-col items-center gap-14">
          <GuideFaqs path={PATH} />
          <GuideBooking />
        </div>
      </section>
    </div>
  );
}
