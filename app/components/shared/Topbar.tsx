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

  const { user, provider, admin } = useUser();

  return (
    <>
      <nav className="topbar px-12">
        <Link href="/" className="flex items-center gap-4">
          <Image src="/thrive-logo.png" alt="logo" width={92} height={40} />
        </Link>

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
                <span className="ms-2 d-none d-sm-inline-block">Login / Signup</span>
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
      <nav className="menubar">
        <ul className="menubar-nav">
          <li className="nav-item"><a className="nav-link active" style={{ paddingLeft: 0 }} href="/">Home</a></li>
          <li className="nav-item"><a className="nav-link" href="/search">Directory</a></li>
          <li className="nav-item"><a className="nav-link" href="/education">Education</a></li>
          <li className="nav-item"><a className="nav-link" href="/about">About Us</a></li>
          <li className="nav-item"><a className="nav-link" href="/podcast">Podcast</a></li>
          <li className="nav-item"><a className="nav-link" href="/products">Healthful Products</a></li>
          <li className="nav-item"><a className="nav-link" href="/provider">Join as a Provider</a></li>
        </ul>
      </nav>
    </>
  );
}

export default Topbar;
