export function GET({ site }) {
  return new Response(`User-agent: *\nDisallow:\n\nSitemap: ${new URL("/sitemap.xml", site).href}\n`, { headers: { "Content-Type": "text/plain" } });
}
