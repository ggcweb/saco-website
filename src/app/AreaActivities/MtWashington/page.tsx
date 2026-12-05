import { type Metadata } from "next";
import mtWash from "~/static/Pictures/Carousel-Pictures/mtwashington_001.png"
import Image from "next/image";
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "~/components/ui/accordion";
import { PageSchema } from "~/app/_components/PageSchema";
import { GuideSection, GuideFaqs, GuideBooking, linkClass } from "~/app/_components/GuideSection";

export const metadata: Metadata = {
  title: "Lodging Near Mount Washington, NH",
  description: "Lodging near Mount Washington: a riverfront motel and kitchen suites in Center Conway, NH, about 50 minutes from the Auto Road. Driving, tours and hiking tips.",
};

export default function MtWashington() {
  return (
    <div className="min-h-screen bg-white">
      <PageSchema path="/AreaActivities/MtWashington/" />
      {/* Hero Section */}
      <section className="relative py-24 bg-ocean-deep text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="heading-display mb-4 animate-fade-in-up">
            Lodging Near Mount Washington, NH
          </h1>
          <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            The Highest Peak in the Northeast
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 container mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-10">

          <div className="rounded-2xl overflow-hidden shadow-xl w-full max-w-3xl transform hover:scale-[1.01] transition-transform duration-300">
            <Image
              src={mtWash}
              alt="Mount Washington"
              className="w-full h-auto object-cover"
              placeholder="blur"
            />
          </div>

          <div className="prose prose-lg text-muted-foreground leading-relaxed">
            <p className="mb-4">
              Mount Washington is your gateway to all this American icon has to offer. At the base you can enjoy the Glen View café,
              and the Red Barn Museum of Auto Road history featuring stagecoaches from the 1800’s up through today.
            </p>
            <p className="mb-4">
              Take a guided tour in an Auto Road van with an experienced and knowledgeable driver and learn about the mountain’s
              ecology, history, legends, and lore. Or you can drive your own vehicle and get an audio tour -
              AND the world famous &quot;THIS CAR CLIMBED MT. WASHINGTON&quot; bumper sticker!
            </p>
            <p>
              The Auto Road is the oldest manmade attraction in America. Guided tours in Auto Road vans are available from
              8:30 am until 5 pm and take approximately 2 hours round trip including 1 hour on the summit.
              Just 25 scenic minutes north of North Conway village on Rt. 16 in Pinkham Notch.
            </p>
          </div>

          <div className="w-full max-w-3xl mt-8">
            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="hiking" className="border rounded-xl px-4 py-2 shadow-sm">
                <AccordionTrigger className="text-xl font-display font-semibold text-ocean-deep hover:text-ocean-deep/80 hover:no-underline">
                  Hiking Trails
                </AccordionTrigger>
                <AccordionContent className="pt-4 text-base text-muted-foreground space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">From the East:</h4>
                    <p>
                      From the eastern side of the mountain, the two most popular trails are the Tuckerman Ravine Trail and the Lion Head Trail.
                      A hiker can do an up-and-back trip using only one of the routes, or can do a loop trip using them both.
                      The Tuckerman Ravine Trail begins at the Appalachian Mountain Club Pinkham Notch Visitor Center on Route 16.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">From the West:</h4>
                    <p>
                      The official parking lot for the Ammonoosuc Ravine Trail and the Jewell Trail is a U.S. Forest Service parking area on the Base Road.
                      The Ammonoosuc Ravine Trail begins at the Base Road parking lot (2500 feet). It travels at first with easy to moderate grades,
                      up to Gem Pool. The Jewell Trail also ascends Mount Washington from the west. Of the major, direct trails, it is the longest,
                      but probably the least difficult in terms of terrain.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <GuideSection title="Getting there from the lodge">
            <p>
              The Mt Washington Auto Road is about 28 miles, or 50 minutes, from Saco River Motor Lodge &amp; Suites. Take Route 302
              west to North Conway, then follow Route 16 north through Glen and Jackson into Pinkham Notch; the Auto Road base is on
              Route 16. On the way you pass{" "}
              <Link href="/AreaActivities/Storyland" className={linkClass}>Story Land</Link> in Glen and Wildcat Mountain in Pinkham
              Notch. The AMC Pinkham Notch Visitor Center, where the Tuckerman Ravine Trail starts, is
              a few miles south of the Auto Road on the same highway.
            </p>
          </GuideSection>

          <GuideSection title="What to know before you go">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-ocean-deep">The weather is serious.</strong> At 6,288 feet, Mount Washington is the
                highest peak in the Northeast and is famous for fast-changing, severe weather. The summit is usually much colder
                and windier than the valley, even in summer, so bring a warm jacket.
              </li>
              <li>
                <strong className="text-ocean-deep">The Auto Road is seasonal.</strong> It opens to the public from late spring
                into the fall and closes on days when summit conditions are too rough. Check the Auto Road&apos;s website the
                morning you plan to go.
              </li>
              <li>
                <strong className="text-ocean-deep">Drive or ride.</strong> The road is steep and narrow with no guardrails in
                places. If you&apos;d rather not drive it yourself, the guided van tours take the wheel for you.
              </li>
              <li>
                <strong className="text-ocean-deep">Pick a clear day.</strong> On a clear day the summit views stretch across
                several states; in cloud you may see very little. Mornings are often clearer.
              </li>
              <li>
                <strong className="text-ocean-deep">Hike only if prepared.</strong> Summit hikes are long, strenuous full days.
                Start early, carry layers, food and water, and turn back if the weather turns. Our{" "}
                <Link href="/AreaActivities/Hiking" className={linkClass}>hiking guide</Link> has easier trails close to the lodge.
              </li>
            </ul>
          </GuideSection>

          <GuideSection title="Make a day of it">
            <p>
              Pair the mountain with lunch in Jackson or North Conway, a stop at the waterfalls in Pinkham Notch, or, in the fall,
              a loop through the <Link href="/AreaActivities/Foliage" className={linkClass}>foliage</Link>. Then come back to the
              quiet of the Saco River for an evening at the fire pits, or a cookout in your suite&apos;s full kitchen.
            </p>
          </GuideSection>

          <div className="w-full max-w-3xl">
            <GuideFaqs path="/AreaActivities/MtWashington/" />
          </div>

          <GuideBooking />

        </div>
      </section>
    </div>
  )
}
