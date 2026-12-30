'use client'

import { useState } from 'react'
import {
  DEFAULT_TARGETS,
  MEAL_SLOTS,
  TODAY,
  addDays,
  createSeedPlan,
  getRecipe,
  isSameDay,
  toKey,
  type MealPlan,
  type MealSlot,
  type PlannedMeal,
} from '@/lib/meal-data'
import { sumDay } from '@/lib/nutrition'
import { AddMealDialog, type AddMealTarget } from './add-meal-dialog'
import { EditTargetsDialog } from './edit-targets-dialog'
import { MealCalendar } from './meal-calendar'
import { NutritionSummary } from './nutrition-summary'
import { TopNav } from './top-nav'

const VISIBLE_DAYS = 4

export function MealPlanner() {
  const [plan, setPlan] = useState<MealPlan>(createSeedPlan)
  const [targets, setTargets] = useState(DEFAULT_TARGETS)
  const [selected, setSelected] = useState(TODAY)
  const [windowStart, setWindowStart] = useState(TODAY)
  const [addTarget, setAddTarget] = useState<AddMealTarget | null>(null)
  const [targetsOpen, setTargetsOpen] = useState(false)

  const selectedDay = plan[toKey(selected)]
  const totals = sumDay(selectedDay, getRecipe)
  const mealsPlanned = MEAL_SLOTS.filter((slot) => selectedDay?.[slot]?.length).length

  function selectDay(date: Date) {
    setSelected(date)
    const offset = Math.round((date.getTime() - windowStart.getTime()) / 86_400_000)
    if (offset < 0 || offset >= VISIBLE_DAYS) setWindowStart(date)
  }

  function shift(delta: number) {
    setSelected((d) => addDays(d, delta))
    setWindowStart((d) => addDays(d, delta))
  }

  function goToday() {
    setSelected(TODAY)
    setWindowStart(TODAY)
  }

  function openAdd(date: Date, slot: MealSlot, current?: PlannedMeal) {
    setSelected(date)
    setAddTarget({ date, slot, current })
  }

  function confirmMeal(meal: Omit<PlannedMeal, 'id'>) {
    if (!addTarget) return
    const { date, slot, current } = addTarget
    const key = toKey(date)
    setPlan((prev) => {
      const items = prev[key]?.[slot] ?? []
      const nextItems = current
        ? items.map((item) => (item.id === current.id ? { ...meal, id: current.id } : item))
        : [...items, { ...meal, id: crypto.randomUUID() }]
      return { ...prev, [key]: { ...prev[key], [slot]: nextItems } }
    })
    setAddTarget(null)
  }

  function removeMeal(date: Date, slot: MealSlot, itemId: string) {
    const key = toKey(date)
    setPlan((prev) => ({
      ...prev,
      [key]: { ...prev[key], [slot]: (prev[key]?.[slot] ?? []).filter((item) => item.id !== itemId) },
    }))
  }

  const dialogDay = addTarget ? { ...plan[toKey(addTarget.date)] } : undefined
  if (dialogDay && addTarget?.current) {
    const currentId = addTarget.current.id
    dialogDay[addTarget.slot] = dialogDay[addTarget.slot]?.filter((item) => item.id !== currentId)
  }

  return (
    <div className="min-h-dvh">
      <TopNav onAddRecipe={() => openAdd(selected, firstEmptySlot(selectedDay) ?? 'Snack')} />
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6 md:px-6 md:py-8">
        <NutritionSummary
          date={selected}
          isToday={isSameDay(selected, TODAY)}
          totals={totals}
          targets={targets}
          mealsPlanned={mealsPlanned}
          onEditTargets={() => setTargetsOpen(true)}
        />
        <MealCalendar
          plan={plan}
          windowStart={windowStart}
          selected={selected}
          kcalTarget={targets.kcal}
          onSelect={selectDay}
          onShift={shift}
          onToday={goToday}
          onAdd={openAdd}
          onRemove={removeMeal}
        />
      </main>

      <AddMealDialog
        target={addTarget}
        dayTotalsBefore={sumDay(dialogDay, getRecipe)}
        targets={targets}
        onOpenChange={(open) => !open && setAddTarget(null)}
        onConfirm={confirmMeal}
      />
      <EditTargetsDialog
        open={targetsOpen}
        targets={targets}
        onOpenChange={setTargetsOpen}
        onSave={(next) => {
          setTargets(next)
          setTargetsOpen(false)
        }}
      />
    </div>
  )
}

function firstEmptySlot(day: MealPlan[string] | undefined) {
  return MEAL_SLOTS.find((slot) => !day?.[slot]?.length)
}
