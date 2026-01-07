import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Wishlist | 2B Stylish",
    description: "Your favorite products saved for later. Browse your wishlist at 2B Stylish.",
    openGraph: {
        title: "Wishlist | 2B Stylish",
        description: "Your favorite products saved for later",
        type: "website",
    },
};

export default function WishlistLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
