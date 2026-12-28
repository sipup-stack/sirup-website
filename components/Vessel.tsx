import { useId } from "react";

export type VesselSize = { id: string; label: string; w: number; h: number; can?: boolean };

/** A water bottle or 20 litre can. `fill` is the water level, 0 to 1. */
export default function Vessel({ w, h, can, fill }: VesselSize & { fill: number }) {
  const clip = useId();
  const neck = can ? w * 0.36 : w * 0.42;
  const cap = can ? h * 0.075 : h * 0.09;
  const shoulder = can ? h * 0.12 : h * 0.24;
  const l = (w - neck) / 2;
  const r = can ? 16 : w * 0.16;
  const top = cap + shoulder;
  const body = `M${l} ${cap} H${l + neck} C${l + neck} ${cap + shoulder * 0.55} ${w - 2} ${cap + shoulder * 0.45} ${w - 2} ${top} V${h - 2 - r} Q${w - 2} ${h - 2} ${w - 2 - r} ${h - 2} H${2 + r} Q2 ${h - 2} 2 ${h - 2 - r} V${top} C2 ${cap + shoulder * 0.45} ${l} ${cap + shoulder * 0.55} ${l} ${cap} Z`;
  const depth = h - cap;
  const wave = Math.min(5, w * 0.06);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <clipPath id={clip}><path d={body} /></clipPath>
      <path d={body} className="v-glass" />
      <g clipPath={`url(#${clip})`}>
        <path
          className="v-water"
          style={{ transform: `translateY(${cap + depth * (1 - fill)}px)` }}
          d={`M0 0 Q${w / 4} ${-wave} ${w / 2} 0 T${w} 0 V${depth + 10} H0 Z`}
        />
        {can
          ? [0.32, 0.46, 0.72, 0.86].map((y) => <path key={y} className="v-rib" d={`M0 ${h * y} H${w}`} />)
          : <rect className="v-band" x="0" y={h * 0.52} width={w} height={h * 0.18} />}
      </g>
      <path d={body} className="v-line" />
      <rect className="v-cap" x={l - 2} y="1" width={neck + 4} height={cap} rx={Math.min(4, cap / 3)} />
    </svg>
  );
}
