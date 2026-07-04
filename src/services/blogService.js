import axios from "axios";
import { BLOG_POSTS } from "../data/experience";

// Placeholder axios instance — point this at your real API or CMS.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
  timeout: 8000,
});

/**
 * Fetches blog posts. Currently resolves local data after a short delay to
 * simulate network latency; swap the body for a real `api.get("/posts")`
 * call once a backend or CMS is wired up.
 */
export async function fetchBlogPosts() {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return BLOG_POSTS;
}
