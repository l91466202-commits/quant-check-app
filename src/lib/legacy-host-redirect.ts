const LEGACY_HOST = "quant-check-app.lovable.app";
const CANONICAL_HOST = "advocaterajesh.com";

export function getLegacyHostRedirect(request: Request): Response | null {
  const url = new URL(request.url);

  if (url.hostname !== LEGACY_HOST) return null;

  url.hostname = CANONICAL_HOST;
  url.protocol = "https:";
  return Response.redirect(url.toString(), 301);
}