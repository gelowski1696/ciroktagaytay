import type { VideoClip } from "@/types";

export function VideoGrid({ videos }: { videos: VideoClip[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {videos.map((video) => (
        <article
          key={video.src}
          className="overflow-hidden rounded-sm border border-stone-light bg-white"
        >
          <div className="bg-text p-2">
            <video
              controls
              preload="metadata"
              playsInline
              className="h-auto w-full rounded-sm bg-black"
            >
              <source src={video.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="space-y-3 px-5 py-5">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow text-moss">Video</p>
              <p className="text-xs uppercase tracking-[0.08em] text-text-muted">
                {video.duration}
              </p>
            </div>
            <h3 className="font-display text-3xl font-light text-text">{video.title}</h3>
            <p className="text-sm leading-6 text-text-muted">{video.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
