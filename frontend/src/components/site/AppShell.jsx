"use client";

import { Toaster } from "@/components/ui/sonner";
import { BriefProvider } from "@/context/BriefContext";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { RouteMeta } from "@/components/site/RouteMeta";
import { Nav } from "@/components/site/Nav";
import { BriefDrawer } from "@/components/site/BriefDrawer";

export const AppShell = ({ children }) => (
  <BriefProvider>
    <SmoothScroll />
    <RouteMeta />
    <Nav />
    {children}
    <BriefDrawer />
    <Toaster position="bottom-center" />
  </BriefProvider>
);
