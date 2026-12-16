import { useCallback } from "react";

let sharedAudio: HTMLAudioElement | null = null;

function getAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudio) sharedAudio = new Audio();
  return sharedAudio;
}

export function useAudioPlayer() {
  const play = useCallback((src: string) => {
    const audio = getAudio();
    if (!audio) return;

    audio.pause();
    const absoluteSrc = new URL(src, window.location.href).href;
    if (audio.src !== absoluteSrc) audio.src = absoluteSrc;
    audio.currentTime = 0;
    void audio.play().catch(() => undefined);
  }, []);

  const stop = useCallback(() => {
    sharedAudio?.pause();
    if (sharedAudio) sharedAudio.currentTime = 0;
  }, []);

  return { play, stop };
}
