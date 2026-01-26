import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | RMK Group of Company",
    description: "Get in touch with RMK Group of Company. Reach out for global workforce solutions, industrial mapping, or strategic business partnerships. Let's start a successful dialogue today.",
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
