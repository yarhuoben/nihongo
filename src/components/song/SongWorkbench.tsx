import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { SongCourse, SongLyricLine, SongLyricSection } from "@/lib/courses/types";
import { useSongAudio } from "@/hooks/useSongAudio";
import { useToast } from "@/hooks/useToast";
import BaToast from "@/components/BaToast";
import SongPlayer from "@/components/song/SongPlayer";
import LyricsViewer from "@/components/song/LyricsViewer";
import { assetPath } from "@/lib/assetPath";
import { clamp, findActiveLineIndex, normalizeLyrics, normalizeSectionRange } from "@/lib/song/lyrics";

export default function SongWorkbench({ course }: { course: SongCourse }) {
  const song = course.song;
  const [showRomaji, setShowRomaji] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [follow, setFollow] = useState(true);
  const { toast, showToast } = useToast();
  const audioSrc = useMemo(() => assetPath(song.audioSrc), [song.audioSrc]);
  const lyrics = useMemo(() => normalizeLyrics(song.lyrics), [song.lyrics]);
  const audio = useSongAudio(audioSrc);
  const activeLineIndex = findActiveLineIndex(lyrics, audio.currentTime);

  useEffect(() => {
    if (audio.error) showToast(audio.error);
  }, [audio.error, showToast]);

  const handleSectionClick = (section: SongLyricSection) => {
    const range = normalizeSectionRange(section);
    audio.playRange(range.start, range.end);
  };

  const handleLineClick = (line: SongLyricLine) => {
    audio.playRange(line.start, line.end);
  };

  const handleStepLine = (offset: number) => {
    const base = activeLineIndex >= 0 ? activeLineIndex : 0;
    const nextIndex = clamp(base + offset, 0, lyrics.length - 1);
    audio.seek(Math.max(0, lyrics[nextIndex].start - 0.05));
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
      <section className="flex flex-wrap items-center gap-3">
        <span className="ba-tag self-start">SONG</span>
        <div className="flex flex-col gap-1">
          <h1 className="ba-title-cn text-3xl text-[#2d4c72]">{song.title ?? course.title}</h1>
          <p className="text-sm text-[#4c5866]">
            {song.artist ? `${song.artist} · ` : ""}
            {course.description}
          </p>
        </div>
        <Link to="/" className="ba-button ba-button--sm ba-button--flat ba-button--secondary ml-auto">
          返回课程目录
        </Link>
      </section>

      <section className="ba-panel flex flex-wrap items-center gap-4">
        <label className="ba-switch text-sm">
          <input type="checkbox" role="switch" checked={showRomaji} onChange={event => setShowRomaji(event.target.checked)} aria-label="显示罗马音" />
          罗马音
        </label>
        <label className="ba-switch text-sm">
          <input type="checkbox" role="switch" checked={showTranslation} onChange={event => setShowTranslation(event.target.checked)} aria-label="显示译文" />
          译文
        </label>
      </section>

      <LyricsViewer
        lines={lyrics}
        currentTime={audio.currentTime}
        activeLineIndex={activeLineIndex}
        showRomaji={showRomaji}
        showTranslation={showTranslation}
        follow={follow}
        playing={audio.playing}
        canPlay={audio.duration > 0}
        canStepPrevious={activeLineIndex > 0}
        canStepNext={activeLineIndex >= 0 && activeLineIndex < lyrics.length - 1}
        onFollowChange={setFollow}
        onToggle={audio.toggle}
        onStepLine={handleStepLine}
        onLineClick={handleLineClick}
        onSectionClick={handleSectionClick}
      />

      <SongPlayer currentTime={audio.currentTime} duration={audio.duration} onSeek={audio.seek} />

      {toast ? <BaToast message={toast.message} toastId={toast.id} /> : null}
    </div>
  );
}
