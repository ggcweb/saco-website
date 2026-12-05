import { type Metadata } from "next";
import { PageSchema } from "~/app/_components/PageSchema";

export const metadata: Metadata = {
  title: "Conway Scenic Railroad Train Rides",
  description: "Ride the Conway Scenic Railroad from North Conway, NH: valley and notch train excursions a short drive from Saco River Motor Lodge.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageSchema path="/AreaActivities/Train/" />
      {children}
    </>
  );
}
