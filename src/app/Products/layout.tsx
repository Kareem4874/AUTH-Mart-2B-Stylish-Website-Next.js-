import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Products | 2B Stylish",
    description: "Browse our latest collection of premium products. Discover the best quality items at 2B Stylish.",
    keywords: ["products", "shopping", "e-commerce", "2B Stylish", "online store"],
    openGraph: {
        title: "Products | 2B Stylish",
        description: "Browse our latest collection of premium products",
        type: "website",
    },
};

export default function ProductsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
