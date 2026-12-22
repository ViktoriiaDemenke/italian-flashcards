import { Volume2 } from "lucide-react";
import { t } from "../lib/ui";
import type { MotherTongue } from "../types";

type SpeakButtonProps = {
  tongue: MotherTongue;
  onSpeak: () => void;
  className?: string;
  inCard?: boolean;
};

export function SpeakButton({ tongue, onSpeak, className = "", inCard = false }: SpeakButtonProps) {
  const shape = inCard
    ? "h-10 w-10 border-slate-700/70 bg-white/5 text-slate-200"
    : "h-11 w-11 border-slate-700 bg-[#0f172a] text-slate-100";
  return (
    <button
      type="button"
      aria-label={t(tongue, "speak")}
      onClick={(event) => {
        event.stopPropagation();
        onSpeak();
      }}
      className={`flex shrink-0 items-center justify-center rounded-full border ${shape} ${className}`}
    >
      <Volume2 className={inCard ? "h-[18px] w-[18px]" : "h-5 w-5"} strokeWidth={1.75} />
    </button>
  );
}
