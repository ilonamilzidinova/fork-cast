'use client'

import { useState } from 'react'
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
import type { Macros } from '@/lib/meal-data'

const FIELDS: { key: keyof Macros; label: string; unit: string; max: number }[] = [
  { key: 'kcal', label: 'Calories', unit: 'kcal', max: 6000 },
  { key: 'protein', label: 'Protein', unit: 'g', max: 400 },
  { key: 'fat', label: 'Fats', unit: 'g', max: 300 },
  { key: 'carbs', label: 'Carbs', unit: 'g', max: 800 },
]

type EditTargetsDialogProps = {
  open: boolean
  targets: Macros
  onOpenChange: (open: boolean) => void
  onSave: (targets: Macros) => void
}

export function EditTargetsDialog({ open, targets, onOpenChange, onSave }: EditTargetsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl p-6 sm:max-w-md">
        {open && <TargetsForm targets={targets} onSave={onSave} />}
      </DialogContent>
    </Dialog>
  )
}

function TargetsForm({ targets, onSave }: Pick<EditTargetsDialogProps, 'targets' | 'onSave'>) {
  const [draft, setDraft] = useState<Record<keyof Macros, string>>({
    kcal: String(targets.kcal),
    protein: String(targets.protein),
    fat: String(targets.fat),
    carbs: String(targets.carbs),
  })

  const parsed = Object.fromEntries(
    FIELDS.map(({ key }) => [key, Number.parseInt(draft[key], 10)]),
  ) as Macros
  const valid = FIELDS.every(({ key, max }) => Number.isFinite(parsed[key]) && parsed[key] > 0 && parsed[key] <= max)

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault()
        if (valid) onSave(parsed)
      }}
    >
      <DialogHeader className="gap-1">
        <DialogTitle className="font-heading text-xl font-bold">Daily targets</DialogTitle>
        <DialogDescription>Shared across the family plan for every day.</DialogDescription>
      </DialogHeader>
      <div className="grid grid-cols-2 gap-4">
        {FIELDS.map(({ key, label, unit, max }) => (
          <label key={key} className="flex flex-col gap-1.5 text-sm font-medium">
            {label}
            <div className="relative">
              <Input
                type="number"
                inputMode="numeric"
                min={1}
                max={max}
                required
                value={draft[key]}
                onChange={(e) => setDraft((prev) => ({ ...prev, [key]: e.target.value }))}
                className="h-10 rounded-xl pr-12 tabular-nums"
              />
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground">
                {unit}
              </span>
            </div>
          </label>
        ))}
      </div>
      <DialogFooter className="m-0 border-0 bg-transparent p-0">
        <Button type="submit" disabled={!valid} className="h-10 rounded-xl px-6">
          Save targets
        </Button>
      </DialogFooter>
    </form>
  )
}
