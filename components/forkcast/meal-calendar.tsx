'use client'

import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  MEAL_SLOTS,
  TODAY,
  addDays,
  getRecipe,
  isSameDay,
  toKey,
  type MealPlan,
  type MealSlot,
  type PlannedMeal,
} from '@/lib/meal-data'
import { sumDay } from '@/lib/nutrition'
import { MealSlotCell } from './meal-card'

type MealCalendarProps = {
  plan: MealPlan
  windowStart: Date
  selected: Date
  kcalTarget: number
  onSelect: (date: Date) => void
  onShift: (delta: number) => void
  onToday: () => void
  onAdd: (date: Date, slot: MealSlot, current?: PlannedMeal) => void
  onRemove: (date: Date, slot: MealSlot, itemId: string) => void
}

const VISIBLE_DAYS = 4
const STRIP_DAYS = Array.from({ length: 21 }, (_, i) => addDays(TODAY, i - 7))

function shortLabel(date: Date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
}

export function MealCalendar(props: MealCalendarProps) {
  const { windowStart, selected, onShift, onToday } = props
  const days = Array.from({ length: VISIBLE_DAYS }, (_, i) => addDays(windowStart, i))
  const rangeLabel = `${days[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${days[
    VISIBLE_DAYS - 1
  ].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`

  return (
    <section aria-labelledby="plan-heading" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col">
          <h2 id="plan-heading" className="font-heading text-xl font-bold tracking-tight">
            Meal plan
          </h2>
          <p className="hidden text-sm text-muted-foreground md:block">{rangeLabel}</p>
          <p className="text-sm text-muted-foreground md:hidden">
            {selected.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => onShift(-1)}
            aria-label="Previous day"
            className="bg-card md:hidden"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => onShift(-VISIBLE_DAYS)}
            aria-label="Previous days"
            className="hidden bg-card md:inline-flex"
          >
            <ChevronLeft />
          </Button>
          <Button variant="outline" onClick={onToday} className="h-8 bg-card px-3">
            Today
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => onShift(1)}
            aria-label="Next day"
            className="bg-card md:hidden"
          >
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => onShift(VISIBLE_DAYS)}
            aria-label="Next days"
            className="hidden bg-card md:inline-flex"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>

      <DesktopGrid {...props} days={days} />
      <MobileDay {...props} />
    </section>
  )
}

function DayHeader({
  date,
  active,
  kcal,
  kcalTarget,
  onSelect,
  compact,
}: {
  date: Date
  active: boolean
  kcal: number
  kcalTarget: number
  onSelect: () => void
  compact?: boolean
}) {
  const today = isSameDay(date, TODAY)
  const pct = Math.min(kcal / kcalTarget, 1) * 100

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`${shortLabel(date)}${today ? ', today' : ''}, ${kcal} kcal planned`}
      className={cn(
        'flex w-full flex-col gap-2 rounded-2xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        compact ? 'min-w-16 items-center px-3 py-2.5' : 'px-4 py-3',
        active
          ? 'border-foreground bg-foreground text-background'
          : 'border-border bg-card hover:border-terracotta/50',
      )}
    >
      <div className={cn('flex w-full items-baseline gap-2', compact ? 'flex-col items-center gap-0.5' : 'justify-between')}>
        <span className={cn('text-xs font-semibold uppercase tracking-widest', active ? 'text-background/70' : 'text-muted-foreground')}>
          {date.toLocaleDateString('en-US', { weekday: 'short' })}
        </span>
        <span className="font-heading text-xl font-bold tabular-nums leading-none">{date.getDate()}</span>
      </div>
      {compact ? (
        <span
          className={cn('size-1.5 rounded-full', today ? 'bg-terracotta' : 'bg-transparent')}
          aria-hidden="true"
        />
      ) : (
        <div className="flex flex-col gap-1.5">
          <div className={cn('h-1 overflow-hidden rounded-full', active ? 'bg-background/20' : 'bg-secondary')}>
            <div className="h-full rounded-full bg-terracotta transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
          <span className={cn('flex items-center justify-between text-xs tabular-nums', active ? 'text-background/80' : 'text-muted-foreground')}>
            {kcal.toLocaleString()} kcal
            {today && (
              <span className={cn('font-semibold', active ? 'text-background' : 'text-primary')}>Today</span>
            )}
          </span>
        </div>
      )}
    </button>
  )
}

function DesktopGrid({
  plan,
  days,
  selected,
  kcalTarget,
  onSelect,
  onAdd,
  onRemove,
}: MealCalendarProps & { days: Date[] }) {
  return (
    <div className="hidden grid-cols-[6rem_repeat(4,minmax(0,1fr))] gap-3 md:grid">
      <div aria-hidden="true" />
      {days.map((date) => (
        <DayHeader
          key={toKey(date)}
          date={date}
          active={isSameDay(date, selected)}
          kcal={sumDay(plan[toKey(date)], getRecipe).kcal}
          kcalTarget={kcalTarget}
          onSelect={() => onSelect(date)}
        />
      ))}

      {MEAL_SLOTS.map((slot) => (
        <SlotRow key={slot} slot={slot}>
          {days.map((date) => {
            const key = toKey(date)
            const active = isSameDay(date, selected)
            return (
              <div
                key={key}
                className={cn(
                  'rounded-2xl transition-shadow',
                  active && 'ring-2 ring-terracotta/30 ring-offset-2 ring-offset-background',
                )}
              >
                <MealSlotCell
                  slot={slot}
                  items={plan[key]?.[slot] ?? []}
                  dayLabel={shortLabel(date)}
                  onAdd={() => onAdd(date, slot)}
                  onSwap={(item) => onAdd(date, slot, item)}
                  onRemove={(item) => onRemove(date, slot, item.id)}
                />
              </div>
            )
          })}
        </SlotRow>
      ))}
    </div>
  )
}

function SlotRow({ slot, children }: { slot: MealSlot; children: React.ReactNode }) {
  return (
    <>
      <div className="flex items-start pt-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{slot}</span>
      </div>
      {children}
    </>
  )
}

function MobileDay({ plan, selected, kcalTarget, onSelect, onAdd, onRemove }: MealCalendarProps) {
  const stripRef = useRef<HTMLDivElement>(null)
  const selectedKey = toKey(selected)
  const day = plan[selectedKey]
  const totals = sumDay(day, getRecipe)

  useEffect(() => {
    const strip = stripRef.current
    const target = strip?.querySelector<HTMLElement>(`[data-day="${selectedKey}"]`)
    if (!strip || !target) return
    strip.scrollTo({
      left: target.offsetLeft - strip.clientWidth / 2 + target.clientWidth / 2,
      behavior: 'smooth',
    })
  }, [selectedKey])

  return (
    <div className="flex flex-col gap-4 md:hidden">
      <div
        ref={stripRef}
        className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
        role="group"
        aria-label="Choose a day"
      >
        {STRIP_DAYS.map((date) => {
          const key = toKey(date)
          return (
            <div key={key} data-day={key} className="snap-center">
              <DayHeader
                compact
                date={date}
                active={key === selectedKey}
                kcal={sumDay(plan[key], getRecipe).kcal}
                kcalTarget={kcalTarget}
                onSelect={() => onSelect(date)}
              />
            </div>
          )
        })}
      </div>

      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{totals.kcal.toLocaleString()} kcal</span> planned
        for {shortLabel(selected)}
      </p>

      <ul className="flex flex-col gap-4">
        {MEAL_SLOTS.map((slot) => (
          <li key={slot} className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{slot}</span>
            <MealSlotCell
              slot={slot}
              items={day?.[slot] ?? []}
              dayLabel={shortLabel(selected)}
              onAdd={() => onAdd(selected, slot)}
              onSwap={(item) => onAdd(selected, slot, item)}
              onRemove={(item) => onRemove(selected, slot, item.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
