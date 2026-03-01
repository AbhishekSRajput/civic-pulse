import { campaigns, posts, siteStats } from "@/data/mock-data";

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchPosts() {
  await delay(420);
  return deepClone(posts).sort((a, b) => {
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}

export async function fetchPostBySlug(slug) {
  await delay(240);
  const post = posts.find((item) => item.slug === slug);
  if (!post) {
    throw new Error("Post not found");
  }
  return deepClone(post);
}

export async function fetchCampaigns() {
  await delay(320);
  return deepClone(campaigns);
}

export async function fetchSiteStats() {
  await delay(260);
  return deepClone(siteStats);
}
