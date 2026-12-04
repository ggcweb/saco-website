import { type Metadata } from "next";
import MainPage from "~/app/MainPage/MainPage"

const title = "Saco River Motor Lodge & Suites | Hotel on the Saco River, Conway NH";
const description =
  "Riverside motel and suites on the Saco River in Center Conway, NH, with an outdoor pool, playground, pet-friendly rooms and kitchen suites. 30 min to Story Land.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Saco River Motor Lodge & Suites",
    title,
    description,
    images: [{ url: "/logo.png", width: 800, height: 600, alt: "Saco River Motor Lodge & Suites" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logo.png"],
  },
};

export default async function Home() {
  return <MainPage />;
}
