import { type Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PageSchema } from "~/app/_components/PageSchema";
import { GuideSection, GuideFaqs, GuideBooking, linkClass } from "~/app/_components/GuideSection";

export const metadata: Metadata = {
  title: "Ski Lodging Near Cranmore & Attitash, NH",
  description: "Ski lodging near Cranmore in North Conway, NH: about 20 minutes away, with kitchen suites and ski packages for Cranmore, Attitash, Wildcat and Shawnee Peak.",
};

export default function Cranmore() {
  return (
    <div className="min-h-screen bg-white">
      <PageSchema path="/AreaActivities/Cranmore/" />
      {/* Hero Section */}
      <section className="relative py-24 bg-ocean-deep text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="heading-display mb-4 animate-fade-in-up">
            Ski Lodging Near Cranmore Mountain
          </h1>
          <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Skiing, Tubing & Mountain Adventure Park
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 container mx-auto max-w-4xl text-center">
        <div className="prose prose-lg mx-auto mb-8">
          <p className="text-xl leading-relaxed text-muted-foreground">
            Cranmore Mountain Resort is located in the heart of North Conway Village.
            Renowned for its family-friendly atmosphere, Cranmore offers skiing and snowboarding in the winter,
            along with a tubing park and mountain adventure park. In the summer, enjoy the mountain coaster,
            scenic chairlift rides, and the aerial adventure park.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Saco River Motor Lodge is about 9 miles (20 minutes) from Cranmore, 17 miles from Attitash in Bartlett and
            26 miles from Wildcat in Pinkham Notch. We offer ski packages with Attitash, Wildcat, Cranmore and Shawnee Peak:
            call 603-447-3720 for details. After a day on the mountain, our 2–3 bedroom suites have full kitchens for the whole group.
          </p>
        </div>

        <Link
          href="https://cranmore.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 btn-primary bg-ocean-deep text-white hover:bg-ocean-deep/90"
        >
          Visit Official Website
          <ExternalLink className="w-4 h-4" />
        </Link>

        <div className="flex flex-col items-center gap-12 mt-16">
          <GuideSection title="Ski areas within reach">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-ocean-deep">Cranmore Mountain, North Conway:</strong> about 9 miles (20 minutes).</li>
              <li><strong className="text-ocean-deep">Attitash, Bartlett:</strong> about 17 miles (35 minutes), west on Route 302.</li>
              <li><strong className="text-ocean-deep">Black Mountain, Jackson:</strong> Jackson village is about 16 miles (32 minutes).</li>
              <li><strong className="text-ocean-deep">Wildcat Mountain, Pinkham Notch:</strong> about 26 miles (47 minutes), north on Route 16.</li>
              <li><strong className="text-ocean-deep">Shawnee Peak, Bridgton, Maine:</strong> east on Route 302, across the state line.</li>
            </ul>
            <p>
              Cranmore is the closest and the easiest with kids: the mountain sits right at the edge of North Conway village, so
              lunch, shopping and{" "}
              <Link href="/AreaActivities/Dining" className={linkClass}>dinner in town</Link> are minutes from the lifts. On
              days you want bigger terrain, Attitash and Wildcat are an easy drive from the same base.
            </p>
          </GuideSection>

          <GuideSection title="Where to stay for a ski trip">
            <p>
              Saco River Motor Lodge &amp; Suites is a family-run motel in Center Conway, on the Saco River. Our Saco Suites sit in
              a separate, newer building with 2 or 3 queen bedrooms, a sitting area with a pull-out couch or daybed, a full kitchen
              and radiant floor heat in winter, so a family or ski group can cook breakfast, pack lunches and warm up together
              after the lifts close. King rooms and double rooms with 2 queen beds work well for couples and smaller families.
              Parking is free and right at your door, which makes loading skis and boots easy, and up to 2 dogs are welcome per
              room or suite.
            </p>
          </GuideSection>

          <GuideSection title="Tips for skiing in the valley">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-ocean-deep">Book holiday weeks early.</strong> Christmas to New Year&apos;s, Martin Luther
                King Jr. weekend and the February school vacation weeks are the busiest of the season.
              </li>
              <li>
                <strong className="text-ocean-deep">Ski midweek if you can.</strong> Lift lines and parking lots are quieter
                Monday through Thursday.
              </li>
              <li>
                <strong className="text-ocean-deep">Drive for winter.</strong> Snow tires or all-wheel drive help on mountain
                roads, and it&apos;s worth checking road conditions before heading up to Pinkham Notch.
              </li>
              <li>
                <strong className="text-ocean-deep">Ask about packages.</strong> We offer ski packages with Attitash, Wildcat,
                Cranmore and Shawnee Peak; call 603-447-3720 for details.
              </li>
              <li>
                <strong className="text-ocean-deep">Not skiing every day?</strong> Spend a day at the{" "}
                <Link href="/AreaActivities/SettlersGreen" className={linkClass}>tax-free outlets</Link>, 15 minutes away, or
                ride the <Link href="/AreaActivities/Train" className={linkClass}>Conway Scenic Railroad</Link>.
              </li>
            </ul>
          </GuideSection>

          <GuideSection title="Cranmore in summer">
            <p>
              Cranmore stays busy after the snow melts, with the mountain coaster, scenic chairlift rides and the aerial adventure
              park. Combine it with a swim in our pool and an afternoon on the{" "}
              <Link href="/AreaActivities/Kayak" className={linkClass}>Saco River</Link>, right next to the lodge.
            </p>
          </GuideSection>

          <GuideFaqs path="/AreaActivities/Cranmore/" />

          <GuideBooking />
        </div>
      </section>
    </div>
  )
}
