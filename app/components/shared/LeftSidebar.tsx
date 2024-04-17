"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  SignOutButton,
  SignedIn,
  useAuth,
  SignInButton,
  SignedOut,
} from "@clerk/nextjs";
import { fetchProviderByAuthUser } from "@/lib/actions/provider.actions";
import { sidebarLinks } from "@/constants";

const LeftSidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { userId } = useAuth();
  const [provider, setProvider] = useState('');
  
  useEffect(() => {
    return () => {
      if (userId) {
        fetchProviderByAuthUser(userId).then((value) => setProvider(value as string));
      }
    }
  }, [userId])
  
  const filteredLinks = sidebarLinks.filter((link) => {
    if (link.route === "/profile" && !userId) {
      return false;
    }
    if (link.route === "/provider" && !provider) {
      return false;
    }
    console.log(userId);
    console.log('provider',provider);
    return true;
  });

  return (
    <section className="custom-scrollbar leftsidebar">
      <div className="flex w-full flex-1 flex-col gap-6 px-6">
        {filteredLinks.map((link) => {
          const isActive =
            (pathname.includes(link.route) && link.route.length > 1) ||
            pathname === link.route;

          if (link.route === "/profile") link.route = `${link.route}/${userId}`;
          if (link.route === "/provider") link.route = `${link.route}/${provider}`;
          
          return (
            <Link
              href={link.route}
              key={link.label}
              className={`leftsidebar_link ${isActive && "bg-primary-500 "}`}
            >
              <Image
                src={link.imgURL}
                alt={link.label}
                width={24}
                height={24}
              />

              <p className="text-light-1 max-lg:hidden">{link.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 px-6">
        <SignedIn>
          <SignOutButton signOutCallback={() => router.push("/sign-in")}>
            <div className="flex cursor-pointer gap-4 p-4">
              <Image
                src="/assets/logout.svg"
                alt="logout"
                width={24}
                height={24}
              />

              <p className="text-light-2 max-lg:hidden">Logout</p>
            </div>
          </SignOutButton>
        </SignedIn>
        <SignedOut>
          <SignInButton>
            <div className="flex cursor-pointer gap-4 p-4">
              <p className="text-light-2 max-lg:hidden">Login</p>
            </div>
          </SignInButton>
        </SignedOut>
      </div>
    </section>
  );
};

export default LeftSidebar;
