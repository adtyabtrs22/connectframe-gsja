"use client";

import { FrameTemplate } from "@/types/photobooth";

interface FramePreviewCardProps {
  frame: FrameTemplate;
  selected?: boolean;
  onSelect?: () => void;
}

export function FramePreviewCard({ frame, selected, onSelect }: FramePreviewCardProps) {
  const isDark =
    frame.backgroundColor.toLowerCase() === "#0f172a" ||
    frame.backgroundColor.toLowerCase() === "#2d4436";

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex flex-col items-center rounded-3xl border-2 p-3 text-left transition-all ${
        selected
          ? "border-[#2D4436] bg-[#F2F6F3] ring-4 ring-[#C9A24D]/35 shadow-lg scale-[1.02]"
          : "border-[#E5DEC9] bg-white hover:border-[#C9A24D] hover:shadow-md"
      }`}
    >
      {/* Mini Photostrip Preview sesuai rasio asli frame (isolate agar zIndex slot tidak tembus keluar kartu) */}
      <div
        className="isolate relative h-[230px] max-w-full overflow-hidden rounded-xl border border-slate-200 shadow-inner"
        style={{
          backgroundColor: frame.backgroundColor,
          aspectRatio: `${frame.canvasWidth || 680} / ${frame.canvasHeight || 1920}`,
        }}
      >
        {frame.slots.map((slot) => (
          <div
            key={slot.id}
            style={{
              left: `${slot.x}%`,
              top: `${slot.y}%`,
              width: `${slot.width}%`,
              height: `${slot.height}%`,
              zIndex: slot.zIndex,
            }}
            className="absolute flex items-center justify-center rounded-md border border-dashed border-slate-400/70 bg-slate-200/75 text-[10px] font-bold text-slate-600"
          >
            {slot.id <= 4 ? `Foto ${slot.id}` : `Acak`}
          </div>
        ))}

        {frame.frameUrl && (
          <img
            src={frame.frameUrl}
            alt={frame.name}
            style={{ zIndex: frame.frameZIndex }}
            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
          />
        )}

        {!frame.frameUrl && (
          <div
            className={`absolute inset-x-0 bottom-2 text-center text-[8px] font-bold tracking-wider ${
              isDark ? "text-[#F5E6C4]" : "text-[#2D4436]"
            }`}
          >
            GRACE &amp; FREDDY • 12.12.26
          </div>
        )}
      </div>

      <div className="mt-3 w-full text-center">
        <p className="truncate text-sm font-bold text-slate-800">{frame.name}</p>
        <p className="text-xs text-slate-500">
          {frame.slots.length >= 8 ? "8 Kotak (4 Pose Acak)" : "4 Foto Vertikal"}
        </p>
      </div>

      {selected && (
        <span className="mt-2 inline-flex items-center rounded-full bg-[#2D4436] px-3 py-0.5 text-xs font-semibold text-[#FAF7F0]">
          Terpilih ✓
        </span>
      )}
    </button>
  );
}
