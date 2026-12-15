import { TEAM } from "@/data/content";
import { TeamView } from "@/components/pages/TeamView";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema, personSchema } from "@/lib/schema";

export const metadata = getRouteMetadata("/about/team");

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Leadership & Team", path: "/about/team" },
        ])}
      />
      {TEAM.map((m) => (
        <JsonLd key={m.slug} data={personSchema(m)} />
      ))}
      <TeamView member={null} />
    </>
  );
}
