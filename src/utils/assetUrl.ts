/**
 * Resolves asset paths relative to the Vite configured base URL (e.g., /Laboratorio/).
 */
export function resolveAssetUrl(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^(https?:|data:|blob:)/i.test(assetPath)) return assetPath;

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = assetPath.replace(/^\/+/, '');
  const basePrefix = normalizedBase.replace(/^\/+/, '');

  if (basePrefix && cleanPath.startsWith(basePrefix)) {
    return `/${cleanPath}`;
  }

  return `${normalizedBase}${cleanPath}`;
}
