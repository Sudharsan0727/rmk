import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Services | RMK Group of Company",
    description: "Explore the diverse industrial and professional services offered by RMK Group. From Real Estate and Cinema Production to Legal Consulting and GST Filing, we deliver excellence through innovation.",
};

export default function ServicesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
