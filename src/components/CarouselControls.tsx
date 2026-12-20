import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const arrow =
  "grid size-11 place-items-center rounded-lg border border-border-strong transition-colors enabled:hover:bg-accent enabled:hover:text-accent-foreground disabled:opacity-40";

type Props = { index: number; total: number; noun: string; onChange: (index: number) => void };

// Hidden for a single item, so it appears on its own once a second entry is added to the data file.
export default function CarouselControls({ index, total, noun, onChange }: Props) {
  if (total < 2) return null;
  return (
    <div className="flex shrink-0 items-center gap-3">
      <span className="whitespace-nowrap text-sm text-muted tabular-nums">
        {index + 1} / {total}
      </span>
      <button type="button" aria-label={`Previous ${noun}`} disabled={index === 0} onClick={() => onChange(index - 1)} className={arrow}>
        <FaChevronLeft aria-hidden />
      </button>
      <button type="button" aria-label={`Next ${noun}`} disabled={index === total - 1} onClick={() => onChange(index + 1)} className={arrow}>
        <FaChevronRight aria-hidden />
      </button>
    </div>
  );
}
