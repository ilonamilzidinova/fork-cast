'use client'

import { useMemo, useState } from 'react'
import { Check, Clock, Leaf, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import {
  PORTIONS,
  RECIPES,
  formatMinutes,
  getRecipe,
  type MealSlot,
  type PlannedMeal,
} from '@/lib/meal-data'
import { scaleMacros, sumMacros, type Macros } from '@/lib/nutrition'

export type AddMealTarget = {
  date: Date
  slot: MealSlot
  current?: PlannedMeal
}

type Filter = 'All' | MealSlot | 'Drinks' | 'Vegetarian' | 'Quick'

const FILTERS: Filter[] = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Drinks', 'Vegetarian', 'Quick']

type AddMealDialogProps = {
  target: AddMealTarget | null
  dayTotalsBefore: Macros
  targets: Macros
  onOpenChange: (open: boolean) => void
  onConfirm: (meal: Omit<PlannedMeal, 'id'>) => void
}

export function AddMealDialog({ target, onOpenChange, ...rest }: AddMealDialogProps) {
  return (
    <Dialog open={target !== null} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[min(44rem,calc(100dvh-2rem))] flex-col gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-xl">
        {target && <AddMealForm key={`${target.date.toISOString()}-${target.slot}-${target.current?.id ?? 'new'}`} target={target} {...rest} />}
      </DialogContent>
    </Dialog>
  )
}

function AddMealForm({
  target,
  dayTotalsBefore,
  targets,
  onConfirm,
}: Omit<AddMealDialogProps, 'onOpenChange' | 'target'> & { target: AddMealTarget }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>(target.slot)
  const [recipeId, setRecipeId] = useState<string | null>(target.current?.recipeId ?? null)
  const [portion, setPortion] = useState<number>(target.current?.portion ?? 1)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return RECIPES.filter((recipe) => {
      if (q && !recipe.title.toLowerCase().includes(q)) return false
      if (filter === 'All') return true
      if (filter === 'Drinks') return recipe.drink
      if (filter === 'Vegetarian') return recipe.vegetarian
      if (filter === 'Quick') return recipe.minutes <= 15
      return recipe.category === filter || recipe.drink
    })
  }, [query, filter])

  const selected = recipeId ? getRecipe(recipeId) : undefined
  const preview = selected ? scaleMacros(selected, portion) : null
  const dayTotalsAfter = preview ? sumMacros([dayTotalsBefore, preview]) : dayTotalsBefore
  const isSwap = Boolean(target.current)
  const dayLabel = target.date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })

  return (
    <>
      <DialogHeader className="gap-1 border-b border-border px-6 pt-6 pb-4">
        <DialogTitle className="font-heading text-xl font-bold">
          {isSwap ? `Swap ${target.slot.toLowerCase()} item` : `Add to ${target.slot.toLowerCase()}`}
        </DialogTitle>
        <DialogDescription>{dayLabel}</DialogDescription>
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes…"
            aria-label="Search recipes"
            className="h-10 rounded-xl bg-background pl-9"
          />
        </div>
        <div className="-mx-6 mt-3 flex gap-1.5 overflow-x-auto px-6 [scrollbar-width:none]" role="group" aria-label="Filter by category">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={cn(
                'whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                filter === item
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {item === 'Quick' ? 'Under 15 min' : item}
            </button>
          ))}
        </div>
      </DialogHeader>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        {results.length === 0 ? (
          <p className="px-3 py-10 text-center text-sm text-muted-foreground">
            No recipes match. Try another search or filter.
          </p>
        ) : (
          <ul className="flex flex-col gap-1" aria-label="Recipes">
            {results.map((recipe) => {
              const active = recipe.id === recipeId
              return (
                <li key={recipe.id}>
                  <button
                    type="button"
                    onClick={() => setRecipeId(recipe.id)}
                    aria-pressed={active}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                      active ? 'bg-accent' : 'hover:bg-secondary',
                    )}
                  >
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="flex items-center gap-1.5 text-sm font-semibold">
                        <span className="truncate">{recipe.title}</span>
                        {recipe.vegetarian && <Leaf className="size-3.5 shrink-0 text-sage" aria-label="Vegetarian" />}
                      </span>
                      <span className="flex flex-wrap items-center gap-x-2 text-xs tabular-nums text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3" aria-hidden="true" />
                          {formatMinutes(recipe.minutes)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{recipe.kcal} kcal</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          P {recipe.protein}g · F {recipe.fat}g · C {recipe.carbs}g
                        </span>
                      </span>
                    </div>
                    <span
                      className={cn(
                        'flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors',
                        active ? 'border-primary bg-primary text-primary-foreground' : 'border-border',
                      )}
                      aria-hidden="true"
                    >
                      {active && <Check className="size-3.5" />}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div className="flex flex-col gap-4 border-t border-border bg-background px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span id="portion-label" className="text-sm font-semibold">
            Portion
          </span>
          <div className="flex rounded-full border border-border bg-card p-1" role="radiogroup" aria-labelledby="portion-label">
            {PORTIONS.map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={portion === value}
                onClick={() => setPortion(value)}
                className={cn(
                  'rounded-full px-3.5 py-1 text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                  portion === value ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {value}×
              </button>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-live="polite">
          <PreviewStat label="Calories" unit="kcal" value={preview?.kcal} dayTotalAfter={dayTotalsAfter.kcal} target={targets.kcal} colorClass="bg-terracotta" />
          <PreviewStat label="Protein" unit="g" value={preview?.protein} dayTotalAfter={dayTotalsAfter.protein} target={targets.protein} colorClass="bg-sage" />
          <PreviewStat label="Fats" unit="g" value={preview?.fat} dayTotalAfter={dayTotalsAfter.fat} target={targets.fat} colorClass="bg-honey" />
          <PreviewStat label="Carbs" unit="g" value={preview?.carbs} dayTotalAfter={dayTotalsAfter.carbs} target={targets.carbs} colorClass="bg-slate-sky" />
        </dl>

        <DialogFooter className="m-0 border-0 bg-transparent p-0">
          <Button
            disabled={!selected}
            onClick={() => selected && onConfirm({ recipeId: selected.id, portion })}
            className="h-10 w-full rounded-xl text-sm sm:w-auto sm:px-6"
          >
            {isSwap ? 'Swap item' : `Add to ${target.slot}`}
          </Button>
        </DialogFooter>
      </div>
    </>
  )
}

function PreviewStat({
  label,
  unit,
  value,
  dayTotalAfter,
  target,
  colorClass,
}: {
  label: string
  unit: string
  value?: number
  dayTotalAfter: number
  target: number
  colorClass: string
}) {
  const pct = Math.min(dayTotalAfter / target, 1) * 100

  return (
    <div className="flex flex-col gap-1.5 rounded-2xl border border-border bg-card p-3">
      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span className={cn('size-1.5 rounded-full', colorClass)} aria-hidden="true" />
        {label}
      </dt>
      <dd className="flex flex-col gap-1.5">
        <span className="font-heading text-lg font-bold tabular-nums leading-none">
          {value ?? '—'}
          <span className="ml-0.5 text-xs font-medium text-muted-foreground">{unit}</span>
        </span>
        <span className="h-1 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
          <span className={cn('block h-full rounded-full transition-[width] duration-300', colorClass)} style={{ width: `${pct}%` }} />
        </span>
        <span className="text-xs tabular-nums text-muted-foreground">
          Day {dayTotalAfter.toLocaleString()}/{target.toLocaleString()}
        </span>
      </dd>
    </div>
  )
}
