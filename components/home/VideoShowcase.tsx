import Link from "next/link";
import { VideoGrid } from "@/components/videos/VideoGrid";
import { buttonVariants } from "@/components/ui/Button";
import { videoClips } from "@/data/videos";

export function VideoShowcase() {
  return (
    <section className="section-shell bg-stone-pale/70">
      <div className="section-inner space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow text-moss">Videos</p>
            <h2 className="display-title text-5xl text-text md:text-6xl">
              Moving walkthroughs that show the penthouse better than still photos alone.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
              These clips give guests a quicker feel for the space, the views, and the
              overall Cirok Tagaytay atmosphere before booking.
            </p>
          </div>
          <Link href="/videos" className={buttonVariants({ variant: "secondary" })}>
            View All Videos
          </Link>
        </div>
        <VideoGrid videos={videoClips} />
      </div>
    </section>
  );
}
