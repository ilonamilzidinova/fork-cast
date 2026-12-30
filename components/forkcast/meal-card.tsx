import { Clock, CupSoda, Flame, Plus, Repeat2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatMinutes, getRecipe, type MealSlot, type PlannedMeal } from '@/lib/meal-data'
import { scaleMacros, sumMacros } from '@/lib/nutrition'

type MealSlotCellProps = {
  slot: MealSlot
  items: PlannedMeal[]
  dayLabel: string
  onAdd: () => void
  onSwap: (item: PlannedMeal) => void
  onRemove: (item: PlannedMeal) => void
}

export function MealSlotCell({ slot, items, dayLabel, onAdd, onSwap, onRemove }: MealSlotCellProps) {
  const resolved = items.flatMap((item) => {
    const recipe = getRecipe(item.recipeId)
    return recipe ? [{ item, recipe, macros: scaleMacros(recipe, item.portion) }] : []
  })
  const slotKcal = sumMacros(resolved.map((entry) => entry.macros)).kcal
  const empty = resolved.length === 0

  return (
    <div
      className={cn(
        'flex h-full min-h-32 flex-col gap-1 rounded-2xl p-1.5',
        empty ? 'border-2 border-dashed border-border' : 'border border-border bg-card',
      )}
    >
      {resolved.length > 1 && (
        <p className="flex items-center justify-between px-2.5 pt-1.5 text-xs tabular-nums text-muted-foreground">
          <span>{resolved.length} items</span>
          <span className="font-semibold text-foreground">{slotKcal.toLocaleString()} kcal</span>
        </p>
      )}

      {!empty && (
        <ul className="flex flex-col divide-y divide-border" aria-label={`${slot} items for ${dayLabel}`}>
          {resolved.map(({ item, recipe, macros }) => (
            <li key={item.id} className="group relative flex flex-col gap-2 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-background">
              <h3 className="flex items-start gap-1.5 pr-14 text-[0.95rem] font-semibold leading-snug text-pretty">
                {recipe.drink && <CupSoda className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-label="Drink" />}
                {recipe.title}
              </h3>
              <div className="absolute top-1.5 right-1.5 flex gap-0.5 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                <button
                  type="button"
                  onClick={() => onSwap(item)}
                  aria-label={`Swap ${recipe.title}`}
                  className="flex size-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <Repeat2 className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(item)}
                  aria-label={`Remove ${recipe.title}`}
                  className="flex size-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  <Clock className="size-3" aria-hidden="true" />
                  {formatMinutes(recipe.minutes)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                  <Flame className="size-3" aria-hidden="true" />
                  {macros.kcal} kcal
                </span>
                {item.portion !== 1 && (
                  <span className="rounded-full border border-border px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
                    {item.portion}×
                  </span>
                )}
              </div>
              <p className="text-xs tabular-nums text-muted-foreground">
                <span className="font-semibold text-foreground">P</span> {macros.protein}g
                <span aria-hidden="true"> · </span>
                <span className="font-semibold text-foreground">F</span> {macros.fat}g
                <span aria-hidden="true"> · </span>
                <span className="font-semibold text-foreground">C</span> {macros.carbs}g
              </p>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={onAdd}
        aria-label={`Add item to ${slot.toLowerCase()} for ${dayLabel}`}
        className={cn(
          'flex items-center justify-center gap-1.5 rounded-xl text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
          empty ? 'flex-1' : 'mt-auto h-9 border border-dashed border-border hover:border-terracotta/60',
        )}
      >
        <Plus className="size-4" aria-hidden="true" />
        Add item
      </button>
    </div>
  )
}
