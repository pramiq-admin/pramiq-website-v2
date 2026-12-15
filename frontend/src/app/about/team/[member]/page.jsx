import { notFound } from "next/navigation";
import { TEAM } from "@/data/content";
import { TeamView } from "@/components/pages/TeamView";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema, personSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAM.map((t) => ({ member: t.slug }));
}

export async function generateMetadata({ params }) {
  const { member } = await params;
  return getRouteMetadata(`/about/team/${member}`);
}

export default async function TeamMemberPage({ params }) {
  const { member } = await params;
  const person = TEAM.find((t) => t.slug === member);
  if (!person) notFound();
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: "Leadership & Team", path: "/about/team" },
          { name: person.name, path: `/about/team/${person.slug}` },
        ])}
      />
      <JsonLd data={personSchema(person)} />
      <TeamView member={member} />
    </>
  );
}
