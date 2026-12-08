"use client";

import { useEffect, useRef } from "react";
import { LABEL } from "../lib/labels";

type Props = {
  /** 프린터로 보낼 것과 같은 비트맵. null이면 아직 못 그림 */
  canvas: HTMLCanvasElement | null;
  empty: boolean;
  copies: number;
};

/** 텍스트 라벨 미리보기: 라벨(가로 60 × 세로 40mm) 테두리 안에 프린터로 보낼 비트맵을 보여 준다 */
export function TextLabelPreview({ canvas, empty, copies }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canvas) return;
    el.width = canvas.width;
    el.height = canvas.height;
    el.getContext("2d")?.drawImage(canvas, 0, 0);
  }, [canvas]);

  // 비트맵 가로는 라벨 가로 전체다. 세로는 헤드 폭까지만 그려질 수 있어(niimbot.ts)
  // 라벨 세로에 대한 비율을 구해 가운데에 놓는다. 40mm 용지는 다 들어가 100%다.
  const heightPct = canvas
    ? Math.min(100, (canvas.height / canvas.width) * (LABEL.widthMm / LABEL.heightMm) * 100)
    : 100;

  return (
    <div className="flex flex-col items-start gap-1.5">
      <div
        className="label-frame relative w-full max-w-80 bg-white"
        style={{ aspectRatio: `${LABEL.widthMm} / ${LABEL.heightMm}` }}
      >
        {empty ? (
          <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-ink-muted">
            문구를 입력하면 라벨이 여기에 표시됩니다.
          </p>
        ) : (
          <canvas
            ref={ref}
            role="img"
            aria-label="텍스트 라벨 미리보기"
            className="absolute inset-x-0 w-full"
            style={{ top: `${(100 - heightPct) / 2}%`, height: `${heightPct}%` }}
          />
        )}
      </div>
      <p className="font-mono text-xs text-ink-muted tabular-nums">
        텍스트 라벨 · {empty ? 0 : copies}장
      </p>
    </div>
  );
}
