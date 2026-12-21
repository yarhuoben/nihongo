import { useCallback, useEffect, useRef, useState } from "react";
import { clamp } from "@/lib/song/lyrics";

export interface SongAudioState {
  currentTime: number;
  duration: number;
  playing: boolean;
  error: string | null;
  toggle: () => void;
  seek: (time: number) => void;
  playRange: (start: number, end: number) => void;
  stop: () => void;
}

export function useSongAudio(src: string): SongAudioState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rangeEndRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const syncTime = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime);
    const rangeEnd = rangeEndRef.current;
    if (rangeEnd !== null && audio.currentTime >= rangeEnd) {
      audio.pause();
      rangeEndRef.current = null;
    }
  }, []);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const handleTime = () => syncTime();
    const handleLoaded = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      setError(null);
    };
    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleEnded = () => {
      setPlaying(false);
      rangeEndRef.current = null;
    };
    const handleError = () => setError("音频加载失败，请检查音频文件或网络。");

    audio.addEventListener("timeupdate", handleTime);
    audio.addEventListener("loadedmetadata", handleLoaded);
    audio.addEventListener("durationchange", handleLoaded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("timeupdate", handleTime);
      audio.removeEventListener("loadedmetadata", handleLoaded);
      audio.removeEventListener("durationchange", handleLoaded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [syncTime]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    rangeEndRef.current = null;
    audio.pause();
    audio.src = src;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    setPlaying(false);
    setError(null);
  }, [src]);

  useEffect(() => {
    if (!playing) return;
    const tick = () => {
      syncTime();
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, [playing, syncTime]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    rangeEndRef.current = null;
    const max = Number.isFinite(audio.duration) ? audio.duration : 0;
    audio.currentTime = clamp(time, 0, max);
    setCurrentTime(audio.currentTime);
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    rangeEndRef.current = null;
    void audio.play().catch((reason: unknown) => {
      console.error("歌曲播放失败", reason);
      setError("歌曲播放失败，请检查浏览器播放权限。");
    });
  }, []);

  const playRange = useCallback((start: number, end: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const max = Number.isFinite(audio.duration) ? audio.duration : 0;
    const safeEnd = clamp(end, 0, max);
    rangeEndRef.current = safeEnd > start ? safeEnd : null;
    audio.currentTime = clamp(start, 0, max);
    setCurrentTime(audio.currentTime);
    void audio.play().catch((reason: unknown) => {
      console.error("单词播放失败", reason);
      setError("单词播放失败，请检查浏览器播放权限。");
    });
  }, []);

  const stop = useCallback(() => {
    audioRef.current?.pause();
    rangeEndRef.current = null;
  }, []);

  return { currentTime, duration, playing, error, toggle, seek, playRange, stop };
}
