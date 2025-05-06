"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { getCookie, setCookie } from "@/lib/actions/cookie.actions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { Card } from "../ui/card";
import { Search } from "lucide-react";

interface Props {
  routeType: string;
  placeholder: string;
  searchString: string | undefined;
  resultCount: number;
}

function Searchbar({ routeType, placeholder, searchString, resultCount }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState(searchString);
  const { toast } = useToast();
  const { isSignedIn, user, isLoaded } = useUser();

  const incrementSearchCountCookie = async () => {
    const cookieValue = await getCookie("searchCount");
    const searchCount = cookieValue ? +cookieValue + 1 : 1;
    setCookie("searchCount", searchCount.toString());

    if (searchCount > 10 && !isSignedIn) {
      toast({
        title: "Create an Account.",
        description:
          "Consider creating an account to save your searches and favorite providers.",
      });
    }
  };

  // query after 0.5s of no input
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (search && search.length > 2) {
        router.push(`/${routeType}?q=` + search);
        incrementSearchCountCookie();
      } else {
        router.push(`/${routeType}`);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [search, routeType]);

  return (
    <Card className="p-4 border border-gray-300 rounded-2xl shadow-md w-full relative">
      <p className="absolute -top-3 left-4 bg-white px-2 text-sm text-gray-500">Search for treatments, clinics, conditions, etc.</p>
      <div className="flex items-center space-x-2 mt-2">
        <span className="text-gray-600 text-sm">{resultCount} results</span>
        <div className="relative flex-1">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <Input
            type="text"
            placeholder={placeholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 w-full"
          />
        </div>
      </div>
    </Card>
  );

  // return (
  //   <div className="searchbar">
  //     <Image
  //       src="/assets/search-gray.svg"
  //       alt="search"
  //       width={24}
  //       height={24}
  //       className="object-contain"
  //     />
  //     <Input
  //       id="text"
  //       value={search}
  //       onChange={(e) => setSearch(e.target.value)}
  //       placeholder={`${placeholder}`}
  //       className="no-focus searchbar_input"
  //     />
  //   </div>
  // );
}

export default Searchbar;
