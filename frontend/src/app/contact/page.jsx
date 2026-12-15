import { Suspense } from "react";
import { ContactView } from "@/components/pages/ContactView";
import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/contact");

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactView />
    </Suspense>
  );
}
