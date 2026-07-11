import { notFound } from "next/navigation";
import { getTopic, topics } from "@/topics/registry";
import { TopicShell } from "@/components/TopicShell";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.meta.slug }));
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  return <TopicShell module={topic} />;
}
