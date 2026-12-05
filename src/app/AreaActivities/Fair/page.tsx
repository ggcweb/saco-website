import { type Metadata } from "next";
import fairLogo from "~/static/Pictures/FairPics/fair-logo.png"
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PageSchema } from "~/app/_components/PageSchema";
import { GuideSection, GuideFaqs, GuideBooking, linkClass } from "~/app/_components/GuideSection";

export const metadata: Metadata = {
  title: "Fryeburg Fair Lodging, 3 Miles Away",
  description: "Fryeburg Fair lodging 3 miles from the fairgrounds: a pet-friendly riverfront motel in Center Conway, NH with kitchen suites. Fair week sells out early.",
};

const path = "/AreaActivities/Fair/";

export default function Fair() {
  return (
    <div className="min-h-screen bg-white">
      <PageSchema path={path} />
      {/* Hero Section */}
      <section className="relative py-24 bg-ocean-deep text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="heading-display mb-4 animate-fade-in-up">
            Fryeburg Fair Lodging: 3 Miles from the Fairgrounds
          </h1>
          <p className="text-xl text-white/80 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Early October in Fryeburg, Maine, about 7 minutes from our door
          </p>
          <div className="mt-4 inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <span className="font-semibold">Closest Motel to the Fryeburg Fair!</span>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 container mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-12">

          <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
            <Image
              src={fairLogo}
              alt="Fryeburg Fair logo"
              className="w-full h-auto object-contain"
            />
          </div>

          <div className="max-w-3xl text-center">
            <p className="text-xl leading-relaxed text-muted-foreground">
              Fryeburg Fair has grown to become Maine&apos;s largest agricultural fair complete with six days of harness racing,
              a farm museum second to none, the world&apos;s largest steer and oxen show and a reputation known throughout North America.
            </p>
          </div>

          <GuideSection title="Where to stay for the Fryeburg Fair">
            <p>
              Saco River Motor Lodge &amp; Suites is a family-run, riverfront motel on the Saco River in Center Conway, New
              Hampshire, about 3 miles from the Fryeburg Fairgrounds. Head east on Route 302 from the lodge, cross the Maine state
              line, and you&apos;re at the fair at 1154 Main Street in Fryeburg in roughly 7 minutes. That short hop matters during
              Fair week, when traffic around Fryeburg gets heavy and a long drive in from farther away eats into your day.
            </p>
            <p>
              Stay in a king room or a double room with 2 queen beds, or
              bring the whole group to a 2 or 3 bedroom Saco Suite with a full kitchen and a private deck over the woods. Every
              room has air conditioning, cable TV, a microwave, a mini-fridge, a coffee maker and free Wi-Fi, and parking is free,
              right at your door.
            </p>
          </GuideSection>

          <GuideSection title="When is the fair?">
            <p>
              The Fryeburg Fair is held every year in early October and traditionally runs for eight days, Sunday to Sunday.
              Exact dates, the racing schedule, show times and admission are posted on the{" "}
              <a href="https://www.fryeburgfair.org/" target="_blank" rel="noopener noreferrer" className={linkClass}>official fair website</a>,
              so check it before you plan which days to go.
            </p>
          </GuideSection>

          <GuideSection title="What to see at the fair">
            <p>
              Beyond the harness racing and the steer and oxen show, the fair fills its grounds with livestock barns (cattle,
              horses, sheep, swine and poultry), pulling competitions, the farm museum, agricultural exhibits, entertainment and
              plenty of fair food.
            </p>
          </GuideSection>

          <GuideSection title="Tips for Fair week">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-ocean-deep">Book early.</strong> Fair week is the busiest week of the year here. All
                reservations need a credit card, and no cancellations are allowed during Fryeburg Fair week.
              </li>
              <li>
                <strong className="text-ocean-deep">Go early, especially on weekends.</strong> Weekends draw the biggest crowds.
                Leaving the lodge in the morning gets you parked and inside before the busiest hours.
              </li>
              <li>
                <strong className="text-ocean-deep">Dress for October.</strong> Mornings can be cold and frosty while afternoons
                warm up, so wear layers and shoes you don&apos;t mind getting muddy in the barns.
              </li>
              <li>
                <strong className="text-ocean-deep">Bringing the dog?</strong> Up to 2 dogs are welcome per room or suite, but
                they can&apos;t be left unattended in rooms. Check the fair&apos;s rules on animals before you plan your day.
              </li>
              <li>
                <strong className="text-ocean-deep">Make a week of it.</strong> Fair week often lines up with{" "}
                <Link href="/AreaActivities/Foliage" className={linkClass}>fall foliage</Link> in the valley. The Kancamagus
                Highway starts about 13 minutes from the lodge, and North Conway&apos;s{" "}
                <Link href="/AreaActivities/SettlersGreen" className={linkClass}>tax-free outlets</Link> are 15 minutes away.
              </li>
            </ul>
          </GuideSection>

          <GuideSection title="After a day at the fair">
            <p>
              Come back to a quiet spot in the woods on the river: light up one of our fire pits, use the grills and picnic
              tables, and let the kids burn off whatever energy they have left on the{" "}
              <Link href="/Amenities" className={linkClass}>playground and soccer field</Link>. For dinner out, our{" "}
              <Link href="/AreaActivities/Dining" className={linkClass}>restaurant guide</Link> covers places in Conway, North
              Conway and Fryeburg.
            </p>
          </GuideSection>

          <GuideFaqs path={path} />

          <Link
            href="https://www.fryeburgfair.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-primary bg-ocean-deep text-white hover:bg-ocean-deep/90"
          >
            Visit Official Fair Website
            <ExternalLink className="w-4 h-4" />
          </Link>

          <GuideBooking />
        </div>
      </section>
    </div>
  )
}
