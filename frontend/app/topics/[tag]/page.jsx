import TopicFeedClient from "@/components/topic-feed-client";

export async function generateMetadata({ params }) {
  const { tag } = await params;
  return { title: `#${tag} — CivicPulse` };
}

export default async function TopicPage({ params }) {
  const { tag } = await params;
  return <TopicFeedClient tag={tag} />;
}
