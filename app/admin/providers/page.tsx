import { fetchProvidersNeedingApproval, fetchProviders, fetchAllProviders } from "@/lib/actions/provider.actions";
import ApproveProvider from "@/components/forms/ApproveProvider";
import Pagination from "@/components/shared/Pagination";
import {
    ColumnDef,
    ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Provider } from "@/lib/constants/types";
import { columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"

async function ProvidersPage({
    params,
}: {
    params: { [key: string]: string | undefined };
}) {
    // @ts-ignore

    type ProvidersResult = {
        providers: Provider[]
        isNext: boolean
    }

    const result: ProvidersResult = await fetchAllProviders({
        pageNumber: params?.page ? +params.page : 1,
        pageSize: 1000,
    });

    return (
        <section>
            <h1 className="head-text text-left">Providers</h1>
            <div className="mt-14 flex flex-col gap-9">
                {result.providers.length === 0 ? (
                    <p className="no-result">No Providers. {JSON.stringify(result)}</p>
                ) : (
                    <DataTable columns={columns} data={result.providers} />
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

export default ProvidersPage;
