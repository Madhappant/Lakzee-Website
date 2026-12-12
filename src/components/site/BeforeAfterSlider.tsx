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
    if (!rect || rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  const inputId = `ba-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div
      ref={frameRef}
      className="relative aspect-[3/4] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl bg-yale"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) setFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        dragging.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <img
        src={after}
        alt={`${label} after`}
        width={900}
        height={1200}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 size-full object-cover object-top"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={before}
          alt={`${label} before`}
          width={900}
          height={1200}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 size-full object-cover object-top"
        />
      </div>

      <span className="micro-label pointer-events-none absolute left-3 top-3 rounded-full bg-yale/90 px-3 py-1 text-[0.68rem] text-dust">
        Before
      </span>
      <span className="micro-label pointer-events-none absolute right-3 top-3 rounded-full bg-goldenrod px-3 py-1 text-[0.68rem] font-bold text-yale">
        After
      </span>

      <label className="sr-only" htmlFor={inputId}>
        Compare before and after for {label}
      </label>
      <input
        id={inputId}
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% before shown`}
        onChange={(e) => setPos(Number(e.target.value))}
        className="peer sr-only"
      />

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-goldenrod peer-focus-visible:[&>span]:ring-2 peer-focus-visible:[&>span]:ring-yale peer-focus-visible:[&>span]:ring-offset-2"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      >
        <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-goldenrod text-yale shadow-md">
          <MoveHorizontal className="size-4 stroke-[2]" />
        </span>
      </div>
    </div>
  );
}
