import "~/styles/globals.css";

import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";

import { Navbar } from "~/app/_components/navbar";
import { Footer } from "~/app/_components/footer";

const siteUrl = "https://www.sacoriverlodgeandsuites.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saco River Motor Lodge & Suites | Pet-Friendly Motel & Hotel in Conway, NH",
    template: "%s | Saco River Motor Lodge"
  },
  description: "Family- and pet-friendly motel and suites on the Saco River in Conway, NH: outdoor pool, playground, fire pits, suites with full kitchens. About 15 minutes to North Conway and Settlers Green, 7 minutes to the Fryeburg Fair.",
  keywords: [
    "Saco River Motor Lodge",
    "Conway NH hotels",
    "Conway NH lodging",
    "North Conway motels",
    "Mt Washington Valley hotels",
    "Mt Washington Valley lodging",
    "family lodging New Hampshire",
    "Saco River accommodations",
    "White Mountains hotels",
    "North Conway NH accommodations",
    "ski lodging New Hampshire",
    "Fryeburg Fair lodging",
    "pet friendly hotels Conway NH",
    "Attitash lodging",
    "Cranmore Mountain lodging",
    "New Hampshire vacation rentals",
    "riverfront motel New Hampshire",
    "motel Conway NH",
    "hotel Center Conway NH",
    "lodging near North Conway",
    "hotels near Settlers Green",
    "ski lodging near Cranmore",
    "suites with kitchen North Conway",
    "places to stay White Mountains NH"
  ],
  authors: [{ name: "Saco River Motor Lodge" }],
  creator: "Saco River Motor Lodge",
  publisher: "Saco River Motor Lodge",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Saco River Motor Lodge & Suites",
    title: "Saco River Motor Lodge & Suites | Family-Friendly Lodging in Conway NH",
    description: "Experience the beauty of the White Mountains! Family-friendly lodging with pool, playground, fire pits, and direct Saco River access. Minutes from North Conway, ski resorts, and Mt Washington Valley attractions.",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "Saco River Motor Lodge & Suites",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saco River Motor Lodge & Suites | Conway NH Lodging",
    description: "Family-friendly lodging on the Saco River with pool, playground & ski packages. Minutes from North Conway & Mt Washington Valley!",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    // "./" resolves to each page's own URL, so every page is canonical to itself
    canonical: "./",
  },
  verification: {
    google: [
      "6COctIBYaux4nJ8qSrtNZM2KbD9znr75zS16waXVt2Q",
      "W4HApjHAzaXBdxKhxTvl9R8JttrgWHDr6FGUToWpcxU",
    ],
    other: {
      "msvalidate.01": "D1DB0885AC0BFD9DC68A55C757730E1B",
    },
  },
  category: "travel",
};

// JSON-LD Structured Data for LocalBusiness/Hotel
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Motel", "Hotel", "LodgingBusiness"],
  "@id": `${siteUrl}/#lodging`,
  name: "Saco River Motor Lodge & Suites",
  description: "Family-friendly motor lodge on the scenic Saco River in Center Conway, NH, with an outdoor pool, playground, fire pits, grills and direct river access. Pet-friendly king rooms, double rooms and 2–3 bedroom suites with full kitchens, about 15 minutes from North Conway in the Mount Washington Valley.",
  hasMap: "https://www.google.com/maps/search/?api=1&query=Saco+River+Motor+Lodge+%26+Suites+2626+E+Main+St+Center+Conway+NH",
  currenciesAccepted: "USD",
  containedInPlace: { "@type": "Place", name: "Mount Washington Valley, White Mountains, New Hampshire" },
  url: siteUrl,
  telephone: "+1-603-447-3720",
  email: "sacorivermotorlodge@yahoo.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2626 E Main St",
    addressLocality: "Center Conway",
    addressRegion: "NH",
    postalCode: "03813",
    addressCountry: "US"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.99799,
    longitude: -71.02629
  },
  image: `${siteUrl}/logo.png`,
  priceRange: "$$",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Outdoor Pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Playground", value: true },
    { "@type": "LocationFeatureSpecification", name: "Fire Pits", value: true },
    { "@type": "LocationFeatureSpecification", name: "BBQ Grills", value: true },
    { "@type": "LocationFeatureSpecification", name: "River Access", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Pet Friendly", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Cable TV", value: true },
    { "@type": "LocationFeatureSpecification", name: "Microwave", value: true },
    { "@type": "LocationFeatureSpecification", name: "Mini Fridge", value: true },
    { "@type": "LocationFeatureSpecification", name: "Coffee Maker", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "Picnic Tables", value: true },
    { "@type": "LocationFeatureSpecification", name: "Soccer Field", value: true },
    { "@type": "LocationFeatureSpecification", name: "Full Kitchen (Suites)", value: true },
    { "@type": "LocationFeatureSpecification", name: "Private Deck (Suites)", value: true },
    { "@type": "LocationFeatureSpecification", name: "Non-Smoking Rooms", value: true }
  ],
  smokingAllowed: false,
  petsAllowed: true,
  checkinTime: "16:00",
  checkoutTime: "10:00",
  starRating: {
    "@type": "Rating",
    ratingValue: "3"
  },
  // Real Google rating (same number shown on the homepage hero), checked 2026-12-13.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "3.5",
    reviewCount: "200",
    bestRating: "5",
    worstRating: "1"
  },
  potentialAction: {
    "@type": "ReserveAction",
    target: "https://reservation.asiwebres.com/v4/RoomAvailability.aspx?id=00e22842fd1a4b53bf3d6654ca2f1b9f&lang=en&Curr=1",
  },
  sameAs: [
    "https://www.facebook.com/SacoRiverLodgeAndSuites",
    "https://www.tripadvisor.co.uk/Hotel_Review-g46054-d1210880-Reviews-Saco_River_Lodge_Suites-Conway_New_Hampshire.html",
    "https://www.booking.com/hotel/us/center-conway-2626-east-main-street.html"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable}`}>
      <head>
        <link rel="icon" href="/logo.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
