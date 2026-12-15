import { Suspense } from "react";
import { ContactView } from "@/components/pages/ContactView";

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactView />
    </Suspense>
  );
}
