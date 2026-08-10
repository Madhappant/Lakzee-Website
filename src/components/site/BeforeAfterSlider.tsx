import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider({
  before,
  after,
  label,
}: {
  before: string;
  after: string;
  label: string;
}) {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative aspect-[3/4] w-full select-none overflow-hidden bg-surface-2"
      onPointerDown={(e) => {
        dragging.current = true;
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) setFromClientX(e.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerLeave={() => {
        dragging.current = false;
      }}
    >
      <img
        src={after}
        alt={`${label} — after`}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-top"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img
          src={before}
          alt={`${label} — before`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-top"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 bg-background/85 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-foreground">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 bg-brand px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-primary-foreground">
        After
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-brand"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      >
        <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center bg-brand text-primary-foreground">
          <MoveHorizontal className="size-4" />
        </span>
      </div>

      <label className="sr-only" htmlFor={`ba-${label.replace(/\s+/g, "-")}`}>
        {`Reveal before and after for ${label}`}
      </label>
      <input
        id={`ba-${label.replace(/\s+/g, "-")}`}
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Reveal before and after for ${label}`}
        className="sr-only"
      />
    </div>
  );
}