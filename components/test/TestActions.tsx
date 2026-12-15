interface TestActionsProps {
  canHint: boolean;
  hintVisible: boolean;
  canNext: boolean;
  busy?: boolean;
  hintBusy?: boolean;
  nextLabel: string;
  onHint: () => void;
  onNext: () => void;
}

export default function TestActions({ canHint, hintVisible, canNext, busy = false, hintBusy = false, nextLabel, onHint, onNext }: TestActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dce9f2] pt-4">
      <button
        type="button"
        className="ba-button ba-button--flat ba-button--secondary"
        onClick={onHint}
        disabled={!canHint || busy || hintBusy}
        aria-pressed={canHint && hintVisible && !hintBusy}
      >
        {hintBusy ? "提示中…" : hintVisible ? "收起提示" : "提示"}
      </button>
      <button
        type="button"
        className="ba-button ba-button--flat"
        onClick={onNext}
        disabled={!canNext || busy}
        aria-busy={busy}
      >
        {busy ? "识别中…" : nextLabel}
      </button>
    </div>
  );
}
