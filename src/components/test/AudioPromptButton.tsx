import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { assetPath } from "@/lib/assetPath";

interface AudioPromptButtonProps {
  prompt: string;
  size?: "sm" | "lg";
  label?: string;
}

export default function AudioPromptButton({ prompt, size = "lg", label = "播放读音" }: AudioPromptButtonProps) {
  const { play } = useAudioPlayer();
  const sizeClass = size === "sm" ? "ba-button--sm" : "ba-button--lg";

  return (
    <button
      type="button"
      className={`ba-button ba-button--flat ba-button--secondary ${sizeClass} flex w-fit items-center gap-2`}
      onClick={() => play(assetPath(`audio/${prompt}.wav`))}
      aria-label={`播放读音：${prompt}`}
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="#2d4664" />
        <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#168dc3" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      {label}
    </button>
  );
}
