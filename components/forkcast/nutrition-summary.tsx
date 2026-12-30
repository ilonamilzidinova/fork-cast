import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Macros } from '@/lib/nutrition'
import { MacroRing } from './macro-ring'

type NutritionSummaryProps = {
  date: Date
  isToday: boolean
  totals: Macros
  targets: Macros
  mealsPlanned: number
  onEditTargets: () => void
}

export function NutritionSummary({
  date,
  isToday,
  totals,
  targets,
  mealsPlanned,
  onEditTargets,
}: NutritionSummaryProps) {
  const heading = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })

  return (
    <section
      aria-labelledby="summary-heading"
      className="rounded-3xl border border-border bg-card p-5 shadow-sm shadow-stone-900/[0.03] sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {isToday ? 'Today' : 'Daily nutrition'}
          </p>
          <h1 id="summary-heading" className="font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            {heading}
          </h1>
          <p className="text-sm text-muted-foreground">
            {mealsPlanned} of 4 meals planned
          </p>
        </div>
        <Button
          variant="outline"
          onClick={onEditTargets}
          className="h-9 gap-2 rounded-full bg-card px-4 text-foreground hover:border-terracotta/60 hover:bg-accent hover:text-accent-foreground"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Edit Targets
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
        <MacroRing label="Calories" value={totals.kcal} target={targets.kcal} unit="kcal" colorClass="text-terracotta" />
        <MacroRing label="Protein" value={totals.protein} target={targets.protein} unit="g" colorClass="text-sage" />
        <MacroRing label="Fats" value={totals.fat} target={targets.fat} unit="g" colorClass="text-honey" />
        <MacroRing label="Carbs" value={totals.carbs} target={targets.carbs} unit="g" colorClass="text-slate-sky" />
      </div>
    </section>
  )
}
