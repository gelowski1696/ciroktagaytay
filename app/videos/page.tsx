import type { Metadata } from "next";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { buildMetadata } from "@/lib/site";
import { videoClips } from "@/data/videos";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Videos | Cirok Tagaytay",
    description:
      "Watch penthouse walkthroughs and short stay videos from Cirok Tagaytay.",
    path: "/videos",
  });
}

export default function VideosPage() {
  return (
    <div className="section-shell">
      <div className="section-inner space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow text-moss">Videos</p>
          <h1 className="display-title text-5xl text-text md:text-6xl">
            Penthouse videos, walkthroughs, and social-style stay clips.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
            Use these videos to get a stronger sense of the package flow, group-friendly
            setup, and visual atmosphere of the Tagaytay penthouse stay.
          </p>
        </div>
        <VideoGrid videos={videoClips} />
      </div>
    </div>
  );
}
