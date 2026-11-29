import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Conway Scenic Railroad Train Rides",
  description: "Ride the Conway Scenic Railroad from North Conway, NH: valley and notch train excursions a short drive from Saco River Motor Lodge.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
