import React from "react";
import type { Metadata } from "next";
import { Inter, Quicksand } from "next/font/google";
import { ClerkProvider, currentUser } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
// import { usePathname, useRouter } from "next/navigation";
import { redirect } from 'next/navigation';
import "../globals.css";
import { Toaster } from "@/components/ui/toaster";
import LeftSidebar from "@/components/shared/LeftSidebar";
import Bottombar from "@/components/shared/Bottombar";
// import RightSidebar from "@/components/shared/RightSidebar";
import Topbar from "@/components/shared/Topbar";
import { fetchAdminUser } from "@/lib/actions/user.actions";

const inter = Inter({ subsets: ["latin"] });
const quick = Quicksand({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Thrive Everywhere",
  description: "Thrive Everywhere",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;
  const adminUser = await fetchAdminUser(clerkUser.id);
  if (!adminUser) {
    redirect('/');
  }

  return (
    <ClerkProvider>
      <html lang="en">
        <body className={quick.className}>
          <Topbar />

          <main className="flex flex-row">
            {/* <LeftSidebar /> */}
            <section className="main-container">
              <div className="w-full max-w-5xl">{children}</div>
            </section>
            {/* @ts-ignore */}
            {/* <RightSidebar /> */}
          </main>

          <Bottombar />
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
