import { notFound } from "next/navigation";
import { TEAM } from "@/data/content";
import { TeamView } from "@/components/pages/TeamView";
import { getRouteMetadata } from "@/lib/seo";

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
  const exists = TEAM.some((t) => t.slug === member);
  if (!exists) notFound();
  return <TeamView member={member} />;
}
