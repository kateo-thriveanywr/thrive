import React from "react";
import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
//import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/toaster";
import Topbar from "@/components/shared/Topbar";
import Footer from "../components/shared/Footer";

import "../globals.css";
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
    <>
    {/*<ClerkProvider>*/}
      <html lang="en">
        <body className={quick.className}>
          <Topbar />
          <main className="max-w-screen flex flex-wrap mb-12">
            {children}
          </main>
          <Footer />
          <Toaster />
        </body>
      </html>
    {/*</ClerkProvider>*/}
    </>
  );
}
