import "server-only";

export const isYouTubeVideoId = (value: unknown): value is string =>
  typeof value === "string" && /^[\w-]{11}$/.test(value);

export async function fetchYouTubeData<T>(
  endpoint: "search" | "channels" | "playlistItems" | "videos",
  params: Record<string, string>,
  revalidate = 86_400,
): Promise<T | null> {
  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  if (!apiKey) return null;

  const url = new URL(`https://youtube.googleapis.com/youtube/v3/${endpoint}`);
  url.search = new URLSearchParams(params).toString();

  try {
    const response = await fetch(url, {
      headers: { "X-Goog-Api-Key": apiKey },
      next: { revalidate },
      signal: AbortSignal.timeout(3_000),
    });
    return response.ok ? await response.json() as T : null;
  } catch {
    return null;
  }
}
