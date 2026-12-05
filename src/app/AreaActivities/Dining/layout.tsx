import { type Metadata } from "next";
import { PageSchema } from "~/app/_components/PageSchema";

const title = "Restaurants in Conway & North Conway NH | Saco River Motor Lodge";
const description =
  "Where to eat near Saco River Motor Lodge: 12 local restaurants in Conway, North Conway and Fryeburg, ME, from breakfast spots to Indian, Mexican and smokehouse.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/AreaActivities/Dining/",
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
      <PageSchema path="/AreaActivities/Dining/" />
      {children}
    </>
  );
}
