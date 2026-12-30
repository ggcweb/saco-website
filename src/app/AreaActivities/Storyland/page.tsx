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
import { GuideSection, GuideFaqs, GuideBooking, linkClass } from "~/app/_components/GuideSection";

type cardData = {
  name: string;
  picture: StaticImageData;
  link: string;
};

const path = "/AreaActivities/Storyland/";

export const metadata: Metadata = {
  title: "Hotels Near Story Land, NH",
  description:
    "Hotels near Story Land in Glen, NH: Saco River Motor Lodge & Suites is 14 miles (about 30 min) from the park, with an outdoor pool, playground and kitchen suites — closer and cheaper than the hotels in North Conway village.",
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
      <PageSchema path={path} />
      {/* Hero Section */}
      <section className="relative py-24 bg-ocean-deep text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="heading-display mb-4 animate-fade-in-up">
            Hotels Near Story Land, NH
          </h1>
          <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            14 miles from the park, on the Saco River in Center Conway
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

            <div className="max-w-3xl text-center">
              <p className="text-xl leading-relaxed text-muted-foreground">
                Looking for hotels near Story Land in Glen, NH? Saco River Motor Lodge &amp; Suites is about 14 miles
                (30 minutes) away in Center Conway — close enough for an easy day trip to the park, with a pool,
                playground and kitchen suites to come back to, at lower rates than the hotels in the village.
              </p>
            </div>

            <GuideSection title="How far is Story Land from the lodge?">
              <p>
                Story Land is about 14 miles, or 30 minutes, from Saco River Motor Lodge &amp; Suites. Of all the
                hotels near Story Land, we&apos;re one of the better bases for a family trip: take Route 302 west from
                Center Conway through Conway and North Conway, then follow Routes 16 and 302 north to Glen. Story Land
                sits on Route 16, right where Route 302 turns west toward Bartlett. On summer weekends, traffic
                through North Conway village can slow things down, so leave a little early if you want to be there
                when the gates open.
              </p>
            </GuideSection>

            <GuideSection title="Why stay here instead of in the village">
              <p>
                Most hotels close to Storyland, NH sit right in North Conway village, closer to the park but at
                village rates and village traffic. Staying with us trades a few extra minutes of driving for a
                quieter stay, free parking right at your door, and{" "}
                <Link href="/RoomsandSuites" className={linkClass}>2 to 3 bedroom suites</Link> with full kitchens,
                so you can pack a lunch for the park and cook dinner instead of eating out every night. Back at the
                lodge there&apos;s a large outdoor pool, a playground, fire pits for s&apos;mores and grills for a
                cookout — and the dog is welcome too.
              </p>
            </GuideSection>

            <GuideSection title="About Story Land">
              <p>
                The Flying Fish, Humpty Dumpty, Bamboo Chutes, Cinderella&apos;s Castle and Pumpkin Coach, the Polar
                Caster, Mother Goose, and the Huff Puff and Whistle Railroad — Story Land has been a New England
                family favorite since 1954, with 21 themed rides, three live shows and acres of landscaped grounds.
              </p>
            </GuideSection>

            <GuideSection title="Planning a Story Land trip">
              <p>
                Story Land&apos;s season runs from late May into late October: weekends to start, every day from mid
                June through Labor Day, then weekends through the fall. Hours and dates change each year, so check
                the park&apos;s calendar before you book. Most families spend a full day in the park, and little ones
                are usually ready for a swim and an early dinner afterward.
              </p>
              <p>
                Make a long weekend of it: a day at Story Land, a day{" "}
                <Link href="/AreaActivities/Kayak" className={linkClass}>tubing or kayaking the Saco River</Link>{" "}
                right next to the lodge, and an afternoon at the{" "}
                <Link href="/AreaActivities/SettlersGreen" className={linkClass}>Settlers Green outlets</Link> on the
                way home.
              </p>
            </GuideSection>

            <GuideFaqs path={path} />

            <GuideBooking />

          </div>
        </div>
      </section>
    </div>
  )
}
