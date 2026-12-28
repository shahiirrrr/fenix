import { getCollection } from 'astro:content';

/**
 * Published services in menu order. Drafts never reach a page or the sitemap.
 * Pass a service id to move that one to the front.
 */
export async function getServices(lead?: string) {
  const services = await getCollection('services', ({ data }) => !data.draft);
  return services.sort(
    (a, b) =>
      Number(b.id === lead) - Number(a.id === lead) ||
      a.data.order - b.data.order,
  );
}
