"use client";
import { useState, useEffect } from "react";
import { fetchAllProviders } from "@/lib/actions/provider.actions";
import { Provider } from "@/lib/constants/types";
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"

function ProvidersPage({
    params,
}: {
    params: { [key: string]: string | undefined };
}) {
    type ProvidersResult = {
        providers: Provider[]
        isNext: boolean
    }
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<[Provider]>();
    const [isNext, setIsNext] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const result = await fetchAllProviders({
                    pageNumber: params?.page ? +params.page : 1,
                    pageSize: 1000,
                });
                // @ts-ignore
                setData(result.providers);
                setIsNext(result.isNext);
            } catch (error) {
                console.error("Something went wrong when trying to get providers.", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // let result = null;
    // try {
    //     setLoading(true);
    //     result = await fetchAllProviders({
    //         pageNumber: params?.page ? +params.page : 1,
    //         pageSize: 1000,
    //     });
    // } catch (error) {
    //     console.error(
    //         "Something went wrong when trying to get providers.",
    //         error
    //     );
    // } finally {
    //     setLoading(false);
    // }

    if (loading) {
        return <h1>Loading...</h1>
    }

    if (data) {
        return (
            <section>
                <h1 className="head-text text-left">Providers</h1>
                <div className="mt-14 flex flex-col gap-9">
                    {/* @ts-ignore */}
                    {data.length === 0 ? (
                        <p className="no-result">No Providers.</p>
                    ) : (
                        <DataTable columns={columns} data={data} />
                    )}
                </div>

                {/* <Pagination
                path="search"
                pageNumber={params?.page ? +params.page : 1}
                isNext={result.isNext}
            /> */}
            </section>
        );
    }
}

export default ProvidersPage;
