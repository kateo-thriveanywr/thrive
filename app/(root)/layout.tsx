import React from "react";
import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

import "../globals.css";
import { Toaster } from "@/components/ui/toaster";
import LeftSidebar from "@/components/shared/LeftSidebar";
import Bottombar from "@/components/shared/Bottombar";
// import RightSidebar from "@/components/shared/RightSidebar";
import Topbar from "@/components/shared/Topbar";
import Footer from "../components/shared/Footer";

const quick = Quicksand({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Thrive Everywhere",
  description: "Thrive Everywhere",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={quick.className}>
          <Topbar />

          <main className="flex flex-row">
            <section className="main-container">
              <div className="w-full max-w-5xl">{children}</div>
            </section>
            {/* @ts-ignore */}
            {/* <RightSidebar /> */}
          </main>
          <Footer />
          <Bottombar />
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
