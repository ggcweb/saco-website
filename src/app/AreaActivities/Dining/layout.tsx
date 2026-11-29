import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Restaurants & Dining Near Conway NH",
  description: "Where to eat near Saco River Motor Lodge: local restaurants in Conway and North Conway, NH, from casual grills to family dining in the Mt Washington Valley.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
