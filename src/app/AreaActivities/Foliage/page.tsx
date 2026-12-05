import * as React from "react"
import Link from "next/link";
import { type StaticImageData } from "next/image";
import { MultiImageSlider } from "~/app/_components/multiImageCar";
import { GuideSection, GuideFaqs, GuideBooking, linkClass } from "~/app/_components/GuideSection";
import foliage from "~/static/Pictures/foliage/foliage.gif"
import cathedral from "~/static/Pictures/foliage/CATHEDRALLEDGE.jpg"
import kanc from "~/static/Pictures/foliage/fullsizerender.jpg"
import dianas from "~/static/Pictures/foliage/tn.jpg"
import crawford from "~/static/Pictures/foliage/FRANK.jpg"
import mtWash from "~/static/Pictures/foliage/img_0350.jpg"
import frank from "~/static/Pictures/foliage/fullsizerender_000.jpg"

type cardData = {
  name: string;
  picture: StaticImageData;
  link: string;
};

const path = "/AreaActivities/Foliage/";

export default function Foliage() {
  const trails: cardData[] = [
    { name: "Foliage", link: "", picture: foliage },
    { name: "Diana's Baths", link: "", picture: dianas },
    { name: "Kancamagus Highway", link: "", picture: kanc },
    { name: "Mount Washington", link: "", picture: mtWash },
    { name: "Franconia Notch", link: "", picture: frank },
    { name: "Cathedral Ledge", link: "", picture: cathedral },
    { name: "Crawford Notch", link: "", picture: crawford },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-ocean-deep text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="heading-display mb-4 animate-fade-in-up">
            Fall Foliage Lodging in the White Mountains
          </h1>
          <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Witness the brilliant crimsons and golds of fall
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center gap-12">

            <div className="text-center max-w-3xl">
              <h2 className="text-2xl font-display font-semibold text-ocean-deep mb-4">
                Spectacular Autumn Views
              </h2>
              <p className="text-lg text-muted-foreground">
                New Hampshire is one of the best places in the world to witness the seasonal transformation.
                From the Kancamagus Highway to Crawford Notch, the White Mountains come alive with color.
              </p>
            </div>

            <div className="w-full">
              <MultiImageSlider
                data={trails}
                backColor={"white"}
                cardColor={"white"}
                textColor={"black"}
                link={false}
                altFallback="Fall foliage in the White Mountains near Conway, NH"
              />
            </div>

            <GuideSection title="A foliage base on the Saco River">
              <p>
                Saco River Motor Lodge &amp; Suites sits in the woods on the banks of the Saco River in Center Conway, at the
                eastern edge of the White Mountains. That puts the best-known foliage drives in New Hampshire within easy reach in
                the morning, and brings you back to a quiet riverfront motel at night, away from the North Conway traffic. Light a
                fire pit after dinner, or book a suite with a full kitchen and a private deck looking out over 50 acres of woodland.
              </p>
            </GuideSection>

            <GuideSection title="When to come">
              <p>
                Peak color in the Mount Washington Valley usually arrives from late September through mid-October. The notches
                and higher elevations turn first, and the color works its way down the valley over the following weeks, so a trip
                anywhere in that window usually finds good color within a short drive. Weekends in late September and early
                October, and the Columbus Day / Indigenous Peoples&apos; Day holiday weekend in particular, are the busiest of the
                year. The <Link href="/AreaActivities/Fair" className={linkClass}>Fryeburg Fair</Link>, about 3 miles from us,
                is in early October as well, so book your room early.
              </p>
            </GuideSection>

            <GuideSection title="Drives and stops near the lodge">
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong className="text-ocean-deep">Kancamagus Highway:</strong> the Conway end is about 6 miles (13 minutes)
                  away. The &ldquo;Kanc&rdquo; climbs west through the White Mountain National Forest to Lincoln, with scenic
                  overlooks, waterfalls and picnic spots. There are no gas stations or services along the way, so fill up in
                  Conway first.
                </li>
                <li>
                  <strong className="text-ocean-deep">Cathedral Ledge and Echo Lake:</strong> just outside North Conway village,
                  roughly 20 minutes from the lodge. A road leads to the top of Cathedral Ledge for a wide view over the valley.
                </li>
                <li>
                  <strong className="text-ocean-deep">Diana&apos;s Baths:</strong> a short, easy walk in Bartlett to a series of
                  cascades and pools, good with kids. Go early on fall weekends; the parking area fills up.
                </li>
                <li>
                  <strong className="text-ocean-deep">Crawford Notch:</strong> follow Route 302 west through Bartlett into the
                  notch for steep, colorful mountainsides and roadside waterfalls.
                </li>
                <li>
                  <strong className="text-ocean-deep">Mount Washington:</strong> the{" "}
                  <Link href="/AreaActivities/MtWashington" className={linkClass}>Auto Road</Link> is about 28 miles
                  (50 minutes) north through Jackson and Pinkham Notch, with views over the color below on a clear day.
                </li>
                <li>
                  <strong className="text-ocean-deep">Franconia Notch:</strong> a longer day trip west over the Kancamagus to
                  Lincoln and up I-93.
                </li>
              </ul>
            </GuideSection>

            <GuideSection title="Tips for leaf peeping">
              <ul className="list-disc pl-6 space-y-2">
                <li>Start early. Overlooks and trailhead parking are quietest in the morning, and the light is softer.</li>
                <li>Try a weekday if you can. Midday traffic on the Kancamagus and through North Conway is heaviest on weekends.</li>
                <li>Pack layers. Mornings in October are often chilly, and it is colder at the higher overlooks.</li>
                <li>
                  Make a rainy day count: North Conway&apos;s{" "}
                  <Link href="/AreaActivities/SettlersGreen" className={linkClass}>tax-free outlets</Link> and the{" "}
                  <Link href="/AreaActivities/Train" className={linkClass}>Conway Scenic Railroad</Link> are about 15 to 17
                  minutes away.
                </li>
              </ul>
            </GuideSection>

            <GuideFaqs path={path} />

            <GuideBooking />
          </div>
        </div>
      </section>
    </div>
  )
}
