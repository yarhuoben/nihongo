import type { VideoConfig } from "@/lib/courses/types";

export default function CourseVideo({ video }: { video: VideoConfig }) {
  const title = video.title ?? "课程教学视频";

  return (
    <section className="ba-panel flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="ba-title-cn text-lg text-[#2d4c72]">{title}</h2>
        <span className="ba-tag ba-subtle-code">{video.type === "iframe" ? "内嵌视频" : "视频"}</span>
      </div>
      <div className="aspect-video w-full overflow-hidden rounded-md border-[3px] border-[#72daff] bg-[#0b1c2c] shadow-[0_4px_0_#52616c66]">{video.type === "iframe" ? <iframe src={video.src} title={title} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> : <video src={video.src} controls preload="metadata" className="h-full w-full" aria-label={title} />}</div>
    </section>
  );
}
