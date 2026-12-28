import { getCollection } from 'astro:content';

/** Published services in menu order. Drafts never reach a page or the sitemap. */
export async function getServices() {
  const services = await getCollection('services', ({ data }) => !data.draft);
  return services.sort((a, b) => a.data.order - b.data.order);
}
