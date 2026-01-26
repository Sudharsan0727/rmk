import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Visual Gallery | RMK Group of Company",
    description: "A visual chronicle of industrial milestones, social welfare initiatives, and the 25-year corporate legacy of RMK Group. Experience our journey through impact and excellence.",
};

export default function GalleryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
