import "server-only";

import { fetchYouTubeData, isYouTubeVideoId } from "@/lib/youtube";
import PropertyVideoGallery from "./PropertyVideoGallery";

const CHANNEL_HANDLE = "@EpropertyClinic";
const REFRESH_SECONDS = 900;

type Channel = { contentDetails?: { relatedPlaylists?: { uploads?: string } } };
type Upload = { contentDetails?: { videoId?: string } };
type Video = {
  id?: string;
  snippet?: { title?: string; publishedAt?: string };
  status?: { embeddable?: boolean; privacyStatus?: string; uploadStatus?: string };
};

async function latestChannelVideos() {
  const channel = await fetchYouTubeData<{ items?: Channel[] }>("channels", {
    part: "contentDetails",
    forHandle: CHANNEL_HANDLE,
    fields: "items(contentDetails/relatedPlaylists/uploads)",
  });
  const playlistId = channel?.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (typeof playlistId !== "string" || !playlistId) return [];

  const uploads = await fetchYouTubeData<{ items?: Upload[] }>(
    "playlistItems",
    {
      part: "contentDetails",
      playlistId,
      maxResults: "10",
      fields: "items(contentDetails/videoId)",
    },
    REFRESH_SECONDS
  );
  const ids = Array.isArray(uploads?.items)
    ? [
        ...new Set(
          uploads.items
            .map((item) => item?.contentDetails?.videoId)
            .filter(isYouTubeVideoId)
        ),
      ]
    : [];
  if (!ids.length) return [];

  const result = await fetchYouTubeData<{ items?: Video[] }>(
    "videos",
    {
      part: "snippet,status",
      id: ids.join(","),
      fields:
        "items(id,snippet(title,publishedAt),status(embeddable,privacyStatus,uploadStatus))",
    },
    REFRESH_SECONDS
  );
  const videos = Array.isArray(result?.items) ? result.items : [];
  return videos
    .flatMap((video) => {
      const id = video?.id;
      const title = video?.snippet?.title?.trim();
      const timestamp = Date.parse(video?.snippet?.publishedAt ?? "");
      if (
        !isYouTubeVideoId(id) ||
        !ids.includes(id) ||
        !title ||
        !Number.isFinite(timestamp) ||
        !video.status?.embeddable ||
        video.status.privacyStatus !== "public" ||
        video.status.uploadStatus !== "processed"
      )
        return [];
      return [{ id, title, timestamp }];
    })
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 3);
}

export default async function RecommendedPropertyVideos() {
  const videos = await latestChannelVideos();

  return (
    <section
      aria-labelledby="recommended-property-videos"
      className="space-y-4 rounded-lg border border-hairline bg-surface-soft p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="type-caption block text-ink">Video Tours</span>
          <h2
            id="recommended-property-videos"
            className="text-[22px] font-[700] leading-tight text-ink"
          >
            Recommended property videos
          </h2>
        </div>
        <a
          href={`https://www.youtube.com/${CHANNEL_HANDLE}`}
          target="_blank"
          rel="noopener noreferrer"
          className="pill-btn-secondary px-4 py-2 text-[14px]"
        >
          View all videos
        </a>
      </div>
      {videos.length > 0 ? (
        <PropertyVideoGallery
          videos={videos.map(({ id, title }) => ({ id, title }))}
        />
      ) : (
        <p className="text-[16px] font-[330] text-ink">
          Watch our latest uploads on the Eproperty Clinic YouTube channel.
        </p>
      )}
    </section>
  );
}
