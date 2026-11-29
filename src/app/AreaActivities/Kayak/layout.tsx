import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Saco River Kayaking, Canoeing & Tubing",
  description: "Kayak, canoe and tube the Saco River right from Saco River Motor Lodge in Center Conway, NH, with local rentals from Saco Bound and Saco River Canoe.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
