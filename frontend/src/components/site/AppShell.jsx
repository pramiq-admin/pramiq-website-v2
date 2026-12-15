"use client";

import dynamic from "next/dynamic";
import { Toaster } from "@/components/ui/sonner";
import { BriefProvider } from "@/context/BriefContext";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Nav } from "@/components/site/Nav";
import { ConsentAnalytics } from "@/components/site/ConsentAnalytics";

const BriefDrawer = dynamic(
  () => import("@/components/site/BriefDrawer").then((m) => m.BriefDrawer),
  { ssr: false }
);

export const AppShell = ({ children }) => (
  <BriefProvider>
    <SmoothScroll />
    <Nav />
    {children}
    <BriefDrawer />
    <ConsentAnalytics />
    <Toaster position="bottom-center" />
  </BriefProvider>
);
