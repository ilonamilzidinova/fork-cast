type MacroRingProps = {
  label: string
  value: number
  target: number
  unit: string
  colorClass: string
}

const SIZE = 132
const STROKE = 12
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function MacroRing({ label, value, target, unit, colorClass }: MacroRingProps) {
  const ratio = target > 0 ? value / target : 0
  const progress = Math.min(ratio, 1)
  const remaining = target - value
  const over = remaining < 0

  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="relative size-28 sm:size-32">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="size-full -rotate-90"
          role="img"
          aria-label={`${label}: ${value.toLocaleString()} of ${target.toLocaleString()} ${unit}`}
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            strokeWidth={STROKE}
            className={`stroke-current opacity-15 ${colorClass}`}
          />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
            className={`stroke-current transition-[stroke-dashoffset] duration-700 ease-out ${colorClass}`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-heading text-2xl font-bold tabular-nums leading-none sm:text-[1.7rem]">
            {value.toLocaleString()}
          </span>
          <span className="mt-1 text-xs tabular-nums text-muted-foreground">
            / {target.toLocaleString()} {unit}
          </span>
        </div>
      </div>
      <figcaption className="flex flex-col items-center gap-0.5 text-center">
        <span className="flex items-center gap-1.5 text-sm font-semibold">
          <span className={`size-2 rounded-full bg-current ${colorClass}`} aria-hidden="true" />
          {label}
        </span>
        <span className="text-xs tabular-nums text-muted-foreground">
          {over
            ? `${Math.abs(remaining).toLocaleString()} ${unit} over`
            : `${remaining.toLocaleString()} ${unit} left · ${Math.round(ratio * 100)}%`}
        </span>
      </figcaption>
    </figure>
  )
}
