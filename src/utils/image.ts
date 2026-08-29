/**
 * Helper to get optimized image URLs for Shopify CDN or external images.
 * Reduces image size drastically for mobile networks (e.g., 400px thumbnail = ~40KB instead of 1MB!).
 */
export function getOptimizedImageUrl(url: string, width: number = 600): string {
  if (!url) return '';
  
  // Handle Shopify CDN images
  if (url.includes('cdn.shopify.com')) {
    try {
      const parsedUrl = new URL(url);
      parsedUrl.searchParams.set('width', width.toString());
      return parsedUrl.toString();
    } catch {
      if (url.includes('?')) {
        return `${url}&width=${width}`;
      }
      return `${url}?width=${width}`;
    }
  }
  
  return url;
}
