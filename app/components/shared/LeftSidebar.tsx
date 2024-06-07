"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { fetchUser, fetchAdminUser } from "@/lib/actions/user.actions";
import {
  fetchProviderByAuthUser,
  fetchProviderByUser,
} from "@/lib/actions/provider.actions";
import {
  SignOutButton,
  SignedIn,
  SignInButton,
  SignedOut,
} from "@clerk/nextjs";
import { sidebarLinks } from "@/constants";
import useUser from "@/hooks/useUser";

const LeftSidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, provider, admin } = useUser();
  const filteredLinks = sidebarLinks.filter((link) => {
    if (link.route === "/profile" && !user?.id) {
      return false;
    }
    if (link.route === "/provider" && !provider?._id) {
      return false;
    }
    if (link.route === "/admin" && !admin) {
      return false;
    }

    return true;
  });

  return (
    <section className="custom-scrollbar leftsidebar">
      <div className="flex w-full flex-1 flex-col gap-6 px-6">
        {filteredLinks.map((link) => {
          const isActive =
            (pathname.includes(link.route) && link.route.length > 1) ||
            pathname === link.route;

          if (link.route === "/profile")
            link.route = `${link.route}/${user?.id}`;
          if (link.route === "/provider")
            link.route = `${link.route}/${provider?._id}`;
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
              <Image
                src={"/assets/logout.svg"} // TODO: new login button
                alt={"Login"}
                width={24}
                height={24}
              />
              <p className="text-light-2 max-lg:hidden">Login</p>
            </div>
          </SignInButton>
        </SignedOut>
      </div>
    </section>
  );
};

export default LeftSidebar;
