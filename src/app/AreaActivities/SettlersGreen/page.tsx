import { type Metadata } from "next";
import settlers from "~/static/Pictures/outlet.png"
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PageSchema } from "~/app/_components/PageSchema";
import { GuideSection, GuideFaqs, GuideBooking, linkClass } from "~/app/_components/GuideSection";

export const metadata: Metadata = {
  title: "Lodging Near Settlers Green Outlets, NH",
  description: "Lodging near Settlers Green Outlet Village: a riverfront motel and kitchen suites in Center Conway, 15 minutes from tax-free shopping in North Conway, NH.",
};

export default function SettlersGreen() {
  return (
    <>
      <div className="min-h-screen bg-white">
        <PageSchema path="/AreaActivities/SettlersGreen/" />
        {/* Hero Section */}
        <section className="relative py-24 bg-ocean-deep text-white text-center">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="heading-display mb-4 animate-fade-in-up">
              Lodging Near Settlers Green Outlet Village
            </h1>
            <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              Tax-Free Shopping in North Conway, NH
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-4 container mx-auto max-w-4xl">
          <div className="flex flex-col items-center gap-8">
            <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-[1.02] transition-transform duration-300">
              <Image
                src={settlers}
                alt="Settlers Green Outlet Village"
                className="w-full h-auto"
                placeholder="blur"
              />
            </div>

            <div className="prose prose-lg text-center max-w-2xl">
              <p className="text-xl leading-relaxed text-muted-foreground">
                Settlers Green Outlet Village is a courtyard inspired outlet shopping center in North Conway, New Hampshire.
                Shop more than 60 national brand name outlet stores and specialty shops and save 30%-60% every day on fashions,
                accessories, jewelry, home furnishings, intimate apparel, shoes, children&apos;s fashions and more.
              </p>
            </div>

            <Link
              href="https://www.settlersgreen.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 btn-primary bg-ocean-deep text-white hover:bg-ocean-deep/90 mt-4"
            >
              Visit Official Website
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Featured Stores Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto max-w-6xl px-4 text-center">
            <h2 className="heading-section text-ocean-deep mb-12">Featured Brands</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                "Adidas", "Coach", "J.Crew Factory", "Kate Spade New York",
                "Michael Kors", "Nike Factory Store", "Polo Ralph Lauren",
                "Under Armour", "Columbia Factory Store", "Levi's Outlet",
                "Banana Republic Factory", "New Balance Factory Store",
                "Old Navy Outlet", "REI Co-Op", "American Eagle Outfitters"
              ].map((store) => (
                <a
                  key={store}
                  href="https://www.settlersgreen.com/directory"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-center min-h-[80px] group"
                >
                  <span className="font-semibold text-ocean-deep group-hover:text-red-600 transition-colors text-center">{store}</span>
                </a>
              ))}
            </div>
            <p className="mt-8 text-muted-foreground">
              Plus over 50 more stores, restaurants and services!
            </p>
          </div>
        </section>

        {/* Guide */}
        <section className="py-16 px-4 container mx-auto max-w-4xl">
          <div className="flex flex-col items-center gap-12">
            <GuideSection title="Getting there from the lodge">
              <p>
                Settlers Green is about 7 miles, or 15 minutes, from Saco River Motor Lodge &amp; Suites. It&apos;s a straight
                drive west on Route 302 from Center Conway to where Route 302 meets Route 16 in North Conway, and the outlet
                village sits right at that junction. Parking at the outlets is free. North Conway village and the Conway Scenic
                Railroad are a couple of minutes farther up Route 16.
              </p>
              <p>
                Staying out here on the Saco River means you can shop all day and come back to a quiet riverfront motel at night,
                with free parking at your door, fire pits and grills, and a 2 or 3 bedroom suite with a full kitchen if you&apos;re
                travelling as a group. Prefer to stay within walking distance of the stores? Our sister property,{" "}
                <a href="https://merrillfarminn.com/" className={linkClass}>Merrill Farm Inn</a>, is right next to Settlers Green.
              </p>
            </GuideSection>

            <GuideSection title="Why shop here">
              <p>
                New Hampshire has no general sales tax, so the price on the tag is what you pay. Combined with outlet pricing,
                that makes Settlers Green a favorite stop for back-to-school, holiday and gear shopping, and it draws shoppers
                from all over New England. Outdoor brands are well represented, which is handy if you need a warmer layer for a
                hike or a day on the slopes. Ask us about our shopping deals when you book.
              </p>
            </GuideSection>

            <GuideSection title="Tips for a shopping day">
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-ocean-deep">Go early or on a weekday.</strong> Weekends, holiday weekends and rainy summer
                  days are the busiest, and traffic on Route 16 through North Conway builds by late morning.
                </li>
                <li>
                  <strong className="text-ocean-deep">Make it a rainy-day plan.</strong> When the weather turns on a hiking or
                  river day, the outlets are only 15 minutes away.
                </li>
                <li>
                  <strong className="text-ocean-deep">Eat nearby.</strong> North Conway has dozens of places to eat; see our{" "}
                  <Link href="/AreaActivities/Dining" className={linkClass}>restaurant guide</Link>.
                </li>
                <li>
                  <strong className="text-ocean-deep">Pair it with the season.</strong> Combine a morning of shopping with{" "}
                  <Link href="/AreaActivities/Cranmore" className={linkClass}>skiing at Cranmore</Link> in winter,{" "}
                  <Link href="/AreaActivities/Foliage" className={linkClass}>a foliage drive</Link> in the fall, or the{" "}
                  <Link href="/AreaActivities/Fair" className={linkClass}>Fryeburg Fair</Link> in early October.
                </li>
              </ul>
            </GuideSection>

            <GuideFaqs path="/AreaActivities/SettlersGreen/" />

            <GuideBooking />
          </div>
        </section>
      </div>
    </>
  )
}
