"use client";
import { useState } from "react";
import { fetchProviders, fetchData } from "@/lib/actions/provider.actions";
import SearchScroll from "@/app/components/shared/SearchScroll";
import { Provider } from "@/lib/constants/types";
export default function Directory() {
    //   const [loading, setLoading] = useState(true);
    // const [providers, setProviders] = useState<Provider[]>([]);
    // const [totalProviders, setTotalProviders] = useState(0);
    //   const [error, setError] = useState<null | Error>(null);

    const fetchData1 = async (page: number) => {
        try {
            const res = await fetch(
                `https://dummyjson.com/products/?limit=10&skip=${(page - 1) * 10}`
            );
            const data = await res.json();
            if (res.ok) {
                console.log('res.ok');
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <SearchScroll
            providers={[]}
            fetchData={fetchData1}
            fetchProviders={fetchProviders}
            totalProviders={0}
        />
    );
};
