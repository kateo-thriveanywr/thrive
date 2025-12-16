"use client";
import { metadata } from "@/app/(root)/layout";
import {
  OrganizationSwitcher,
  SignOutButton,
  SignedIn,
  SignInButton,
  SignedOut,
} from "@clerk/nextjs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { dark } from "@clerk/themes";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { DropdownMenuCheckboxItem } from "../ui/dropdown-menu";
import useUser from "@/hooks/useUser";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons";

function Topbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, provider, admin } = useUser();

  const items = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Directory" },
    { href: "/education", label: "Education" },
    { href: "/about", label: "About Us" },
    { href: "/podcast", label: "Podcast" },
    //{ href: "/products", label: "Healthful Products" },
    { href: "/provider", label: "Join as a Provider" },
  ];


  return (
    <>
      <nav className="topbar px-12">
        <Link href="/" className="flex items-center gap-4">
          <Image src="/ThriveEverywhereLogo-noBG.png" alt="logo" width={92} height={92} />
        </Link>

        {items.map((it) => {
          const isActive = pathname === it.href;
          return (
            <Link
              key={it.href}
              href={it.href}
              className={
                "inline-flex items-center px-3 py-2 rounded-md transition-colors " +
                (isActive
                  ? "bg-gray-300 text-white"                 // selected background + text
                  : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800") // hover darker bg
              }
              aria-current={isActive ? "page" : undefined}
              prefetch={false}
            >
              <span className={isActive ? "curve-underline relative" : "relative"}>
                {it.label}
              </span>
            </Link>
          );
        })}

        <div className="flex items-center gap-1">
          <SignedIn>
            <DropdownMenu>
              <DropdownMenuTrigger>My Account</DropdownMenuTrigger>
              <DropdownMenuContent>
                {user && (<>
                <DropdownMenuItem onClick={() => router.push(`/account/${user?._id}`)}>Account Information</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push(`/profile/${user?._id}`)}>Profile View</DropdownMenuItem>
                </>)}
                {provider && <DropdownMenuItem onClick={() => router.push(`/provider/${provider?._id}`)}>Provider</DropdownMenuItem>}
                {admin && <><DropdownMenuSeparator /><DropdownMenuItem onClick={() => router.push(`/admin`)}>Admin</DropdownMenuItem></>}
                <DropdownMenuSeparator />
                <DropdownMenuLabel>
                  <SignOutButton signOutCallback={() => router.push("/")}>
                    Logout
                  </SignOutButton>
                </DropdownMenuLabel>
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>
          <SignedOut>
            <SignInButton>
              <button className="login_btn ms-2 ms-xl-0">
                <FontAwesomeIcon icon={faArrowRightFromBracket} />
                <span className="ms-2 d-none d-sm-inline-block">Provider Login</span>
              </button>
            </SignInButton>
          </SignedOut>
          <OrganizationSwitcher
            appearance={{
              elements: {
                organizationSwitcherTrigger: "py-2 px-4",
              },
            }}
          />
        </div>

      </nav>
    </>
  );
}

export default Topbar;
