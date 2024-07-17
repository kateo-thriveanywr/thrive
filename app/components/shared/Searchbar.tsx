"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { getCookie, setCookie } from "@/lib/actions/cookie.actions";

import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";

interface Props {
  routeType: string;
  placeholder: string;
}

function Searchbar({ routeType, placeholder }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState("");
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

  // query after 0.3s of no input
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (search) {
        router.push(`/${routeType}?q=` + search);
        incrementSearchCountCookie();
      } else {
        router.push(`/${routeType}`);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search, routeType]);

  return (
    <div className="searchbar">
      <Image
        src="/assets/search-gray.svg"
        alt="search"
        width={24}
        height={24}
        className="object-contain"
      />
      <Input
        id="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={`${placeholder}`}
        className="no-focus searchbar_input"
      />
    </div>
  );
}

export default Searchbar;
