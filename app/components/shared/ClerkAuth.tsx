"use client";
import {
  OrganizationSwitcher,
  SignOutButton,
  SignedIn,
  SignInButton,
  SignedOut,
} from "@clerk/nextjs";
import useUser from "@/hooks/useUser";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";

export default function ClerkAuth()
{
    const router = useRouter();
    const { user, provider, admin } = useUser();
    
    return (
        <>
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
        </>
    );
}