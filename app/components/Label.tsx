import type { CSSProperties } from "react";
import { formatLabelDate } from "../lib/date";
import type { LabelPage } from "../lib/labels";
import { CLINIC_NAME } from "../lib/vaccines";

type Props = {
  page: LabelPage;
  style?: CSSProperties;
};

/** 접종 안내 라벨 한 장 (가로 60 × 세로 40mm). 프린터 비트맵은 labelCanvas.ts가 같은 규칙으로 그린다. */
export function Label({ page, style }: Props) {
  return (
    <div className="label" style={style}>
      <div className="label-head">
        <span>{CLINIC_NAME} · 예방접종 안내</span>
        {page.total > 1 && (
          <span className="label-page">
            {page.index}/{page.total}
          </span>
        )}
      </div>
      <div className="label-date">{formatLabelDate(page.date)} 이후 접종</div>
      <div className="label-rule" />
      <ul className="label-body">
        {page.items.map((vaccine) => (
          <li key={vaccine} className="label-item">
            {vaccine}
          </li>
        ))}
      </ul>
    </div>
  );
}
