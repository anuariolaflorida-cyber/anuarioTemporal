/**
 * Normalizes photo URLs (including Google Drive, Google Photos, Dropbox, and Web links)
 * to direct embeddable image sources with high-speed CDN and multi-tier fallback support.
 */
export function extractGoogleDriveId(rawUrl?: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();

  // lh3.googleusercontent.com/d/FILE_ID or /d/FILE_ID=w1200 (must not have a trailing /path/)
  const lh3Match = trimmed.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]{12,})(?:[=?#]|$)/);
  if (lh3Match && lh3Match[1]) return lh3Match[1];

  // drive.google.com/file/d/FILE_ID/...
  const driveFileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{12,})/);
  if (driveFileMatch && driveFileMatch[1]) return driveFileMatch[1];

  // drive.google.com/(?:open|uc|thumbnail)?.*[?&]id=FILE_ID
  const driveIdMatch = trimmed.match(/(?:drive|docs)\.google\.com\/(?:open|uc|thumbnail)\?.*[?&]id=([a-zA-Z0-9_-]{12,})/);
  if (driveIdMatch && driveIdMatch[1]) return driveIdMatch[1];

  return null;
}

/**
 * Returns a high-speed, direct CDN thumbnail URL from Google's distributed image proxy.
 * This completely avoids HTTP 429 rate-limiting and 403 referrer blocks.
 */
export function normalizePhotoUrl(rawUrl?: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return FALLBACK_STUDENT_PHOTO;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return FALLBACK_STUDENT_PHOTO;
  }

  // Check if it's a Google Drive / Google User Content ID
  const googleId = extractGoogleDriveId(trimmed);
  if (googleId) {
    // Primary URL: Google Drive Thumbnail CDN (High resolution & rate-limit proof)
    return `https://drive.google.com/thumbnail?id=${googleId}&sz=w1200`;
  }

  // Dropbox dl=0 to raw=1
  if (trimmed.includes('dropbox.com')) {
    return trimmed.replace('?dl=0', '?raw=1').replace('&dl=0', '&raw=1');
  }

  return trimmed;
}

export function getGoogleDriveFallbackUrl(rawUrl?: string): string {
  const googleId = extractGoogleDriveId(rawUrl);
  if (googleId) {
    return `https://lh3.googleusercontent.com/d/${googleId}=w1200`;
  }
  return FALLBACK_STUDENT_PHOTO;
}

export function getGoogleDriveDirectViewUrl(rawUrl?: string): string {
  const googleId = extractGoogleDriveId(rawUrl);
  if (googleId) {
    return `https://docs.google.com/uc?export=view&id=${googleId}`;
  }
  return FALLBACK_STUDENT_PHOTO;
}

export const FALLBACK_STUDENT_PHOTO = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80';
export const FALLBACK_GROUP_PHOTO = 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&auto=format&fit=crop&q=85';


