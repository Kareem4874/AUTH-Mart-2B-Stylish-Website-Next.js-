"use client"
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { addProductToWishlist, getUserWishlist, removeProductFromWishlist } from "@/app/actions/Wishlist.action";
import { toast } from "@/lib/utils";

type WishlistItem = {
    _id: string;
    title?: string;
    imageCover?: string;
    price?: number;
};

type WishlistContextValue = {
    items: WishlistItem[];
    isLoading: boolean;
    add: (productId: string) => Promise<void>;
    remove: (productId: string) => Promise<void>;
    has: (productId: string) => boolean;
    count: number;
    refresh: () => Promise<void>;
};

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<WishlistItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const load = useCallback(async () => {
        setIsLoading(true);
        const res = await getUserWishlist();
        const data = (res as { data?: { data?: WishlistItem[] } })?.data?.data ?? [];
        setItems(Array.isArray(data) ? data : []);
        setIsLoading(false);
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const add = useCallback(async (productId: string) => {
        const res = await addProductToWishlist(productId);
        if (res.status === 200 || res.status === 201) {
            await load();
            toast({
                title: "Added to Wishlist",
                description: "Product has been added to your wishlist successfully",
                type: "success"
            });
        } else if (res.status === 401) {
            toast({
                title: "Authentication required",
                description: "Please login to use wishlist",
                type: "error"
            });
        } else {
            toast({
                title: "Failed to Add",
                description: res.message || "Could not add product to wishlist",
                type: "error"
            });
        }
    }, [load]);

    const remove = useCallback(async (productId: string) => {
        // optimistic update
        const previous = items;
        setItems(prevItems => prevItems.filter((item: WishlistItem) => item._id !== productId));

        const res = await removeProductFromWishlist(productId);
        if (!(res.status === 200 || res.status === 201)) {
            // revert on failure
            setItems(previous);
            if (res.status === 401) {
                toast({ title: "Authentication required", description: "Please login to manage wishlist", type: "error" });
            } else {
                toast({ title: "Remove failed", description: res.message || "Could not remove item", type: "error" });
            }
        }
    }, [items]);

    const has = useCallback((productId: string) => {
        return items.some((p: WishlistItem) => p._id === productId);
    }, [items]);

    const value = useMemo<WishlistContextValue>(() => ({
        items,
        isLoading,
        add,
        remove,
        has,
        count: items.length,
        refresh: load,
    }), [items, isLoading, add, remove, has, load]);

    return (
        <WishlistContext.Provider value={value}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const ctx = useContext(WishlistContext);
    if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
    return ctx;
}


