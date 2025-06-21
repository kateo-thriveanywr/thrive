"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { getCookie, setCookie } from "@/lib/actions/cookie.actions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { useToast } from "@/components/ui/use-toast";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { Card } from "../ui/card";
import { Search } from "lucide-react";

interface Props {
  routeType: string;
  placeholder: string;
  searchParam: string | undefined;
  resultCount: number;
}

function Searchbar({ routeType, placeholder, searchParam, resultCount }: Props) {
  const router = useRouter();
  const { toast } = useToast();
  const { isSignedIn, user, isLoaded } = useUser();
  const [searchFor, setSearchFor] = useState(searchParam);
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

  const handleKeyDown = (e: { key: string; }) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };
  const handleSearch = () => router.push(`/search?q=` + searchFor);

  // query after 0.5s of no input
  useEffect(() => {
    // console.log('use Effect search.', search);
    const delayDebounceFn = setTimeout(() => {
      if (searchFor && searchFor.length > 2) {
        // toast({title: `search if: ${search}`});
        // router.refresh();
        console.log(`/${routeType}?q=${searchFor}`);
        // router.push(`/${routeType}?q=${search}`);
        incrementSearchCountCookie();
      } else {
        // toast({title: "search else"});
        // router.push(`/${routeType}`);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchFor, routeType]);

  return (
    <Card className="p-4 border border-gray-300 rounded-2xl shadow-md w-full relative">
      <p className="absolute -top-3 left-4 bg-white px-2 text-sm text-gray-500">Search for treatments, clinics, conditions, etc.</p>
      <div className="flex items-center space-x-2 mt-2">
        <span className="text-gray-600 text-sm">{resultCount} results</span>
        <div className="relative flex flex-grow py-2">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <Input
            type="text"
            placeholder={placeholder}
            defaultValue={searchFor}
            onChange={(e) => setSearchFor(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pl-8 w-full"
          />
          <Button className="ml-1" onClick={handleSearch}><Search size={16} /></Button>

        </div>
      </div>
    </Card>
  );
}

export default Searchbar;
