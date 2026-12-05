import { type Metadata } from "next";
import MainPage from "~/app/MainPage/MainPage"

const title = "Saco River Motor Lodge & Suites | Hotel in Conway, NH";
const description =
  "Hotel in Conway, NH on the Saco River: a pet-friendly riverfront motel in Center Conway with a pool and kitchen suites, near North Conway and the Fryeburg Fair.";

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
