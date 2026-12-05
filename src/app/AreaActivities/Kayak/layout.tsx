import { type Metadata } from "next";
import { PageSchema } from "~/app/_components/PageSchema";

const title = "Saco River Kayaking & Tubing, Conway NH | Saco River Motor Lodge";
const description =
  "Kayak, canoe and tube the Saco River in Center Conway, NH. Saco Bound rentals are just down Route 302 from Saco River Motor Lodge: calm water and sandy beaches.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/AreaActivities/Kayak/",
    siteName: "Saco River Motor Lodge & Suites",
    title,
    description,
    images: [{ url: "/logo.png", width: 800, height: 600, alt: "Saco River Motor Lodge & Suites" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/logo.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema path="/AreaActivities/Kayak/" />
      {children}
    </>
  );
}
