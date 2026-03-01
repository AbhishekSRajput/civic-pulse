import CategoryFeedClient from "@/components/category-feed-client";

function slugToLabel(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  return { title: `${slugToLabel(category)} — CivicPulse` };
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  return <CategoryFeedClient categorySlug={category} />;
}
