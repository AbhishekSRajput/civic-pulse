import IssueDetailClient from "@/components/issue-detail-client";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: `${slug.replace(/-/g, " ")} — CivicPulse`,
  };
}

export default async function IssuePage({ params }) {
  const { slug } = await params;
  return <IssueDetailClient slug={slug} />;
}
