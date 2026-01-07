import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Shopping Cart | 2B Stylish",
    description: "Review your cart and proceed to checkout. Shop with confidence at 2B Stylish.",
    openGraph: {
        title: "Shopping Cart | 2B Stylish",
        description: "Review your cart and proceed to checkout",
        type: "website",
    },
};

export default function CartLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
