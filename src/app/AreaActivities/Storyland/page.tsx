import { type Metadata } from "next";
import { type StaticImageData } from "next/image";
import storyland from "~/static/Pictures/Carousel-Pictures/storyland.jpg";
import P1 from "~/static/Pictures/Storyland/img.png"
import P2 from "~/static/Pictures/Storyland/img_1.png"
import P3 from "~/static/Pictures/Storyland/img_2.png"
import P4 from "~/static/Pictures/Storyland/img_3.png"
import P5 from "~/static/Pictures/Storyland/img_4.png"
import P6 from "~/static/Pictures/Storyland/img_5.png"
import P7 from "~/static/Pictures/Storyland/img_6.png"
import Link from "next/link";
import { MultiImageSlider } from "~/app/_components/multiImageCar";
import { PageSchema } from "~/app/_components/PageSchema";

type cardData = {
  name: string;
  picture: StaticImageData;
  link: string;
};

const title = "Hotel Near Story Land NH | Saco River Motor Lodge & Suites";
const description =
  "Hotel near Storyland in Glen, NH: Saco River Motor Lodge & Suites is 14 miles (about 30 min) from the park, with an outdoor pool, playground and kitchen suites.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/AreaActivities/Storyland/",
    siteName: "Saco River Motor Lodge & Suites",
    title,
    description,
    images: [{ url: "/logo.png", width: 800, height: 600, alt: "Saco River Motor Lodge & Suites" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/logo.png"] },
};

export default function Storyland() {
  const imageArr: cardData[] = [
    { name: "", picture: storyland, link: "" },
    { name: "", picture: P1, link: "" },
    { name: "", picture: P2, link: "" },
    { name: "", picture: P3, link: "" },
    { name: "", picture: P4, link: "" },
    { name: "", picture: P5, link: "" },
    { name: "", picture: P6, link: "" },
    { name: "", picture: P7, link: "" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageSchema path="/AreaActivities/Storyland/" />
      {/* Hero Section */}
      <section className="relative py-24 bg-ocean-deep text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="heading-display mb-4 animate-fade-in-up">
            Hotel Near Storyland: Family Lodging 30 Minutes from Story Land
          </h1>
          <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Where Fantasy Lives!
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center gap-12">

            <div className="w-full">
              <MultiImageSlider
                data={imageArr}
                backColor={"white"}
                cardColor={"white"}
                link={false}
                textColor={"black"}
                altFallback="Story Land theme park in Glen, NH"
              />
            </div>

            <div className="prose prose-lg text-center max-w-3xl">
              <p className="text-xl leading-relaxed font-medium text-ocean-deep">
                A dream come true for all children.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The Flying Fish, Humpty Dumpty, Bamboo Chutes, Cinderella and her Castle and Pumpkin Coach,
                the Polar Caster, Mother Goose, Huff Puff and Whistle Railroad, and so many more...
                Story Land is open every summer: weekends from Memorial Day Weekend through mid June;
                every day from mid June to Labor Day; and then Saturdays & Sundays from Labor Day through Columbus Day.
                With 21 wonderfully themed rides, three lively shows, countless unique play areas, and acres of
                beautifully landscaped gardens and immaculate grounds, Story Land is the perfect place to create
                family memories to last a lifetime. A New England favorite for generations of families since 1954.
              </p>
              <h2 className="text-2xl font-semibold text-ocean-deep pt-4">How far is Story Land from the lodge?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Story Land is about 14 miles (30 minutes) from Saco River Motor Lodge. Families like staying with us for Story Land weekends: a pool and playground to come back to, suites with full kitchens, and lower rates than the hotels in the village.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The drive is easy: take Route 302 west from Center Conway through Conway and North Conway, then follow Routes 16 and 302 north to Glen. Story Land sits on Route 16 in Glen, right where Route 302 turns west toward Bartlett. On summer weekends traffic through North Conway village can slow things down, so leave a little early if you want to be there when the gates open.
              </p>
              <h2 className="text-2xl font-semibold text-ocean-deep pt-4">Planning a Story Land trip</h2>
              <p className="text-muted-foreground leading-relaxed">
                Story Land&apos;s season runs from late May into late October: weekends to start, every day from mid June through Labor Day, then weekends through the fall. Hours and dates change each year, so check the park&apos;s calendar before you book. Most families spend a full day in the park, and little ones are usually ready for a swim and an early dinner afterward.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                That&apos;s where staying with us helps. Our <Link href="/RoomsandSuites" className="text-ocean-deep font-semibold underline">2–3 bedroom suites</Link> have full kitchens, so you can pack lunches and cook dinner instead of eating out every night. Back at the lodge there&apos;s a large outdoor pool, a playground, fire pits for s&apos;mores and grills for a cookout, and the dog is welcome too.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Make a long weekend of it: a day at Story Land, a day <Link href="/AreaActivities/Kayak" className="text-ocean-deep font-semibold underline">tubing or kayaking the Saco River</Link> right next to the lodge, and an afternoon at the Settlers Green outlets on the way home.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
