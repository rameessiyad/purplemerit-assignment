"use client";

import { useEffect, useRef, useState } from "react";
import { ImageIcon } from "lucide-react";
import { authSubmit } from "@/components/auth/authStyles";

const CIRCLE_RATIO = 0.745; // crop circle diameter relative to the stage
const MAX_ZOOM = 1.7; // relative to "cover" fit
const DEFAULT_SLIDER = 27;
const OUTPUT_SIZE = 400;

type CropStepProps = {
  src: string;
  onCancel: () => void;
  onSave: (croppedDataUrl: string) => void;
  /** Called when the image can't be loaded or saved (e.g. offline). */
  onFail: () => void;
};

const clamp = (v: number, lim: number) => Math.max(-lim, Math.min(lim, v));

export function CropStep({ src, onCancel, onSave, onFail }: CropStepProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const drag = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  const [stage, setStage] = useState(376);
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [slider, setSlider] = useState(DEFAULT_SLIDER);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setStage(el.clientWidth));
    ro.observe(el);
    setStage(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const D = stage * CIRCLE_RATIO;
  const minZoom = CIRCLE_RATIO;
  const zoom = minZoom + (slider / 100) * (MAX_ZOOM - minZoom);
  const cover = natural ? stage / Math.min(natural.w, natural.h) : 1;
  const scale = cover * zoom;
  const dw = natural ? natural.w * scale : 0;
  const dh = natural ? natural.h * scale : 0;
  const limX = Math.max(0, (dw - D) / 2);
  const limY = Math.max(0, (dh - D) / 2);
  const cx = clamp(pos.x, limX);
  const cy = clamp(pos.y, limY);

  const save = () => {
    const img = imgRef.current;
    if (!img || !natural) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      onFail();
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = OUTPUT_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const sx = (dw / 2 - D / 2 - cx) / scale;
    const sy = (dh / 2 - D / 2 - cy) / scale;
    ctx.drawImage(img, sx, sy, D / scale, D / scale, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
    onSave(canvas.toDataURL("image/png"));
  };

  return (
    <div className="px-6 pb-8 pt-8 sm:px-8">
      <h2
        id="signin-title"
        className="text-center text-[20px] font-bold leading-7 tracking-[-0.02em] text-[#2b2b33]"
      >
        Crop your photo
      </h2>
      <p className="mt-[19px] text-center text-[12px] leading-4 text-[#666]">
        For best results, use a PNG or JPG image at least 300 × 300px.
      </p>

      <div
        ref={stageRef}
        className="relative mt-5 aspect-square w-full cursor-grab touch-none select-none overflow-hidden rounded-[12px] bg-[#111] active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { px: e.clientX, py: e.clientY, ox: cx, oy: cy };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          setPos({
            x: clamp(d.ox + e.clientX - d.px, limX),
            y: clamp(d.oy + e.clientY - d.py, limY),
          });
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt="Photo to crop"
          draggable={false}
          onError={onFail}
          onLoad={(e) =>
            setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })
          }
          className="pointer-events-none absolute left-1/2 top-1/2 max-w-none"
          style={{
            width: natural ? dw : undefined,
            height: natural ? dh : undefined,
            opacity: natural ? 1 : 0,
            transform: `translate(calc(-50% + ${cx}px), calc(-50% + ${cy}px))`,
          }}
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.3)]"
          style={{ width: `${CIRCLE_RATIO * 100}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-5 flex h-5 items-center text-[#333]">
        <ImageIcon size={14} strokeWidth={1.75} aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={100}
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          aria-label="Zoom"
          className="crop-slider mx-3.5 min-w-0 flex-1"
        />
        <ImageIcon size={18} strokeWidth={1.75} aria-hidden="true" />
      </div>

      <div className="mt-5 grid grid-cols-[158fr_206fr] gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-12 cursor-pointer rounded-[8px] text-[14px] font-medium text-[#444] transition-colors hover:bg-[#f4f4f5]"
        >
          Cancel
        </button>
        <button type="button" onClick={save} disabled={!natural} className={authSubmit}>
          Save Photo
        </button>
      </div>
    </div>
  );
}
