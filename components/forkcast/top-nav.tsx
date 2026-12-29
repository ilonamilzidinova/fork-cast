import { Plus, Users, UtensilsCrossed } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const TABS = ['Meal Plan', 'Recipes', 'Shopping List'] as const

export function TopNav({ onAddRecipe }: { onAddRecipe: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:gap-8 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2" aria-label="ForkCast home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-terracotta/15 text-primary">
              <UtensilsCrossed className="size-5" aria-hidden="true" />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight">ForkCast</span>
          </a>
          <div className="flex items-center gap-2 md:hidden">
            <Button size="icon" onClick={onAddRecipe} aria-label="Add recipe">
              <Plus />
            </Button>
            <FamilyAvatar />
          </div>
        </div>

        <nav aria-label="Main" className="-mx-1 overflow-x-auto">
          <ul className="flex items-center gap-1 px-1">
            {TABS.map((tab) => {
              const active = tab === 'Meal Plan'
              return (
                <li key={tab}>
                  <a
                    href="#"
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors',
                      active
                        ? 'bg-foreground text-background'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                    )}
                  >
                    {tab}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-4 md:flex">
          <Button onClick={onAddRecipe} className="h-9 gap-1.5 px-4">
            <Plus />
            Add Recipe
          </Button>
          <FamilyAvatar />
        </div>
      </div>
    </header>
  )
}

function FamilyAvatar() {
  return (
    <div className="flex items-center gap-2">
      <span className="hidden items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
        <Users className="size-3.5" aria-hidden="true" />
        Shared Family
      </span>
      <Avatar className="size-9 ring-2 ring-card">
        <AvatarFallback className="bg-secondary font-semibold text-foreground">AM</AvatarFallback>
      </Avatar>
    </div>
  )
}
