const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('civicpulse_token');
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? `API error ${res.status}`);
  }

  return res.json();
}

// ── Category mapping ──────────────────────────────────────────────────────────

const CATEGORY_ENUM = {
  'Housing Justice': 'HOUSING_JUSTICE',
  'Climate Action': 'CLIMATE_ACTION',
  'Digital Rights': 'DIGITAL_RIGHTS',
  'Public Health': 'PUBLIC_HEALTH',
  'Labor Rights': 'LABOR_RIGHTS',
  'Education Access': 'EDUCATION_ACCESS',
  'Infrastructure': 'INFRASTRUCTURE',
  'Civic Sense': 'CIVIC_SENSE',
};

// ── Issues ────────────────────────────────────────────────────────────────────

export async function fetchPosts({ category, search, page = 1, limit = 20 } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'All') {
    params.set('category', CATEGORY_ENUM[category] ?? category);
  }
  if (search) params.set('search', search);
  params.set('page', String(page));
  params.set('limit', String(limit));

  const result = await apiFetch(`/issues?${params}`);
  // result.data is already normalized by the backend (author.name, metrics.comments, etc.)
  return result.data;
}

export async function fetchPostBySlug(slug) {
  return apiFetch(`/issues/${slug}`);
}

export async function createPost(data) {
  return apiFetch('/issues', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// ── Campaigns ─────────────────────────────────────────────────────────────────

export async function fetchCampaigns() {
  return apiFetch('/campaigns');
}

// ── Site stats ────────────────────────────────────────────────────────────────

export async function fetchSiteStats() {
  return apiFetch('/stats');
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export function logout() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('civicpulse_token');
  }
}

export async function fetchMe() {
  return apiFetch('/auth/me');
}

// ── Comments ──────────────────────────────────────────────────────────────────

export async function fetchComments(slug) {
  return apiFetch(`/issues/${slug}/comments`);
}

export async function postComment(slug, content) {
  return apiFetch(`/issues/${slug}/comments`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  });
}

export async function upvoteComment(commentId) {
  return apiFetch(`/comments/${commentId}/upvote`, { method: 'POST' });
}
