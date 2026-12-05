import { type Metadata } from "next";

export const metadata: Metadata = {
    title: { default: "Things to Do in Conway & North Conway NH", template: "%s | Saco River Motor Lodge" },
    description: "Mt Washington Valley activities: skiing at Attitash, Wildcat & Cranmore, hiking, Settler's Green outlets, Storyland, Fryeburg Fair & Saco River kayaking.",
    keywords: ["Mt Washington Valley activities", "North Conway attractions", "Conway NH things to do", "Fryeburg Fair lodging", "Attitash ski lodge", "Storyland hotel", "White Mountains hiking", "Settler's Green shopping", "Saco River kayaking"],
    openGraph: {
        title: "Area Activities Near Saco River Motor Lodge | Mt Washington Valley",
        description: "Explore skiing, hiking, shopping, theme parks & more! We're minutes from Attitash, Cranmore, Storyland, Settler's Green, and the scenic Saco River.",
    },
};

// Breadcrumb/FAQ JSON-LD is rendered per page (PageSchema), so subpages get their own trail.
export default function ActivitiesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
