interface BaToastProps {
  message: string;
  toastId?: number;
}

export default function BaToast({ message, toastId }: BaToastProps) {
  return (
    <div key={toastId} className="ba-toast ba-toast--top" role="status" aria-live="polite">
      {message}
    </div>
  );
}
