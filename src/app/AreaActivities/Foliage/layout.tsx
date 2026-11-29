import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Fall Foliage in the White Mountains NH",
  description: "Peak fall foliage near Conway and North Conway, NH: the Kancamagus Highway, scenic drives and leaf-peeping spots minutes from Saco River Motor Lodge.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
