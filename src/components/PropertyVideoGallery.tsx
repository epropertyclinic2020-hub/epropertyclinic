"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type Video = { id: string; title: string };

export default function PropertyVideoGallery({ videos }: { videos: Video[] }) {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  return (
    <div className="space-y-4">
      {activeVideo && (
        <div id="recommended-property-video-player" className="space-y-2.5">
          <iframe
            key={activeVideo.id}
            src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&playsinline=1`}
            title={activeVideo.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video w-full rounded-md bg-primary"
          />
          <div className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-[14px] font-[480] text-ink">
            <a
              href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Watch on YouTube
            </a>
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="underline-offset-4 hover:underline"
            >
              Close player
            </button>
          </div>
        </div>
      )}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              onClick={() => setActiveVideo(video)}
              aria-label={`Play ${video.title}`}
              aria-pressed={activeVideo?.id === video.id}
              className="group flex h-full w-full flex-col overflow-hidden rounded-md border border-hairline bg-canvas text-left transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span className="relative block aspect-video w-full bg-surface-soft">
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`}
                  alt=""
                  width={320}
                  height={180}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span
                  className="absolute inset-0 grid place-items-center"
                  aria-hidden="true"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-primary text-on-primary transition-transform group-hover:scale-105">
                    <Play size={17} fill="currentColor" />
                  </span>
                </span>
              </span>
              <span className="line-clamp-2 px-3 py-2.5 text-[14px] font-[480] leading-snug text-ink">
                {video.title}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
