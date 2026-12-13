export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  cta?: { title: string; text: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  metaDescription: string;
  endCta: string;
  content: BlogSection[];
}

export const posts: BlogPost[] = [];

export const getPost = (slug: string) => {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
};

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
