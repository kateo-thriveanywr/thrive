"use client";
import InfiniteScroll from "react-infinite-scroll-component";
import ProviderCard from "@/app/components/cards/ProviderCard";
import { useState } from "react";
import { Provider } from "@/lib/constants/types";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

export default function SearchScroll ({
  providers,
  fetchData,
  fetchProviders,
  totalProviders,
}: {
  providers: Provider[];
  fetchData: (page: number) => Promise<void>;
  fetchProviders: any;
  totalProviders: number;
}) {
  console.log('Search Scroll');
  useInfiniteScroll(fetchProviders);
//   const [pageNumber, setPageNumber] = useState(1);

//   const handleLoadMoreData = () => {
//     setPageNumber((prevPage) => {
//       const nextPage = prevPage + 1;
//       fetchData({pageNumber: nextPage});
//       return nextPage;
//     });
//   };

  return (
    <div>
        Providers Length:{providers.length}
    </div>
  );
};
