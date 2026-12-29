export type MealSlot = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'

export const MEAL_SLOTS: MealSlot[] = ['Breakfast', 'Lunch', 'Dinner', 'Snack']

export type Macros = {
  kcal: number
  protein: number
  fat: number
  carbs: number
}

export type Recipe = Macros & {
  id: string
  title: string
  category: MealSlot
  minutes: number
  vegetarian?: boolean
  drink?: boolean
}

export type PlannedMeal = {
  id: string
  recipeId: string
  portion: number
}

export type DayPlan = Partial<Record<MealSlot, PlannedMeal[]>>
export type MealPlan = Record<string, DayPlan>

export const PORTIONS = [0.5, 1, 1.5, 2] as const

export const DEFAULT_TARGETS: Macros = {
  kcal: 2000,
  protein: 130,
  fat: 65,
  carbs: 210,
}

export const RECIPES: Recipe[] = [
  { id: 'yogurt-bowl', title: 'Greek Yogurt Bowl with Honey & Walnuts', category: 'Breakfast', minutes: 10, kcal: 380, protein: 24, fat: 14, carbs: 40, vegetarian: true },
  { id: 'overnight-oats', title: 'Cinnamon Apple Overnight Oats', category: 'Breakfast', minutes: 5, kcal: 360, protein: 14, fat: 10, carbs: 54, vegetarian: true },
  { id: 'shakshuka', title: 'Shakshuka with Feta & Sourdough', category: 'Breakfast', minutes: 25, kcal: 420, protein: 22, fat: 22, carbs: 34, vegetarian: true },
  { id: 'omelette', title: 'Spinach & Mushroom Omelette', category: 'Breakfast', minutes: 12, kcal: 310, protein: 24, fat: 21, carbs: 6, vegetarian: true },
  { id: 'pancakes', title: 'Oat & Banana Pancakes', category: 'Breakfast', minutes: 20, kcal: 410, protein: 16, fat: 12, carbs: 60, vegetarian: true },

  { id: 'chicken-quinoa', title: 'Lemon Herb Chicken & Quinoa', category: 'Lunch', minutes: 25, kcal: 520, protein: 42, fat: 16, carbs: 50 },
  { id: 'lentil-soup', title: 'Red Lentil & Carrot Soup', category: 'Lunch', minutes: 35, kcal: 390, protein: 20, fat: 9, carbs: 56, vegetarian: true },
  { id: 'tuna-salad', title: 'Niçoise-Style Tuna Salad', category: 'Lunch', minutes: 15, kcal: 450, protein: 34, fat: 22, carbs: 28 },
  { id: 'caesar-wrap', title: 'Chicken Caesar Wrap', category: 'Lunch', minutes: 15, kcal: 490, protein: 36, fat: 18, carbs: 44 },
  { id: 'grain-bowl', title: 'Roasted Chickpea Grain Bowl', category: 'Lunch', minutes: 30, kcal: 510, protein: 18, fat: 18, carbs: 68, vegetarian: true },

  { id: 'turkey-meatballs', title: 'Turkey Meatballs & Tomato Orzo', category: 'Dinner', minutes: 40, kcal: 560, protein: 38, fat: 18, carbs: 62 },
  { id: 'honey-salmon', title: 'Honey-Garlic Salmon with Jasmine Rice', category: 'Dinner', minutes: 30, kcal: 580, protein: 36, fat: 22, carbs: 56 },
  { id: 'beef-chili', title: 'Slow-Cooker Beef & Bean Chili', category: 'Dinner', minutes: 360, kcal: 540, protein: 38, fat: 20, carbs: 48 },
  { id: 'tofu-stir-fry', title: 'Tofu & Broccoli Stir-Fry', category: 'Dinner', minutes: 20, kcal: 470, protein: 24, fat: 18, carbs: 52, vegetarian: true },
  { id: 'roast-chicken', title: 'Sheet-Pan Roast Chicken & Potatoes', category: 'Dinner', minutes: 50, kcal: 610, protein: 44, fat: 24, carbs: 52 },
  { id: 'mushroom-pasta', title: 'Creamy Mushroom Tagliatelle', category: 'Dinner', minutes: 25, kcal: 590, protein: 20, fat: 22, carbs: 76, vegetarian: true },

  { id: 'apple-pb', title: 'Apple Slices & Peanut Butter', category: 'Snack', minutes: 3, kcal: 190, protein: 8, fat: 6, carbs: 23, vegetarian: true },
  { id: 'hummus', title: 'Hummus & Veggie Sticks', category: 'Snack', minutes: 5, kcal: 180, protein: 6, fat: 9, carbs: 18, vegetarian: true },
  { id: 'cottage-berries', title: 'Cottage Cheese & Berries', category: 'Snack', minutes: 3, kcal: 160, protein: 14, fat: 4, carbs: 16, vegetarian: true },
  { id: 'energy-bites', title: 'Oat & Date Energy Bites', category: 'Snack', minutes: 15, kcal: 210, protein: 5, fat: 9, carbs: 28, vegetarian: true },
  { id: 'edamame', title: 'Sea-Salt Edamame', category: 'Snack', minutes: 5, kcal: 150, protein: 12, fat: 6, carbs: 10, vegetarian: true },
  { id: 'clementines', title: 'Clementines (2)', category: 'Snack', minutes: 1, kcal: 80, protein: 2, fat: 0, carbs: 15, vegetarian: true },

  { id: 'cappuccino', title: 'Cappuccino', category: 'Snack', minutes: 3, kcal: 110, protein: 6, fat: 6, carbs: 8, vegetarian: true, drink: true },
  { id: 'matcha-latte', title: 'Matcha Oat Latte', category: 'Snack', minutes: 5, kcal: 140, protein: 4, fat: 5, carbs: 20, vegetarian: true, drink: true },
  { id: 'berry-smoothie', title: 'Berry Protein Smoothie', category: 'Snack', minutes: 5, kcal: 260, protein: 24, fat: 5, carbs: 30, vegetarian: true, drink: true },
  { id: 'orange-juice', title: 'Fresh Orange Juice', category: 'Snack', minutes: 5, kcal: 110, protein: 2, fat: 0, carbs: 26, vegetarian: true, drink: true },
]

const RECIPE_MAP = new Map(RECIPES.map((recipe) => [recipe.id, recipe]))

export function getRecipe(id: string) {
  return RECIPE_MAP.get(id)
}

export function scaleMacros(macros: Macros, portion: number): Macros {
  return {
    kcal: Math.round(macros.kcal * portion),
    protein: Math.round(macros.protein * portion),
    fat: Math.round(macros.fat * portion),
    carbs: Math.round(macros.carbs * portion),
  }
}

export function sumDay(day: DayPlan | undefined): Macros {
  const total: Macros = { kcal: 0, protein: 0, fat: 0, carbs: 0 }
  if (!day) return total
  for (const slot of MEAL_SLOTS) {
    for (const meal of day[slot] ?? []) {
      const recipe = getRecipe(meal.recipeId)
      if (!recipe) continue
      const scaled = scaleMacros(recipe, meal.portion)
      total.kcal += scaled.kcal
      total.protein += scaled.protein
      total.fat += scaled.fat
      total.carbs += scaled.carbs
    }
  }
  return total
}

export function formatMinutes(minutes: number) {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`
}

// Demo anchor date so the seeded plan lines up with "today".
export const TODAY = new Date(2026, 11, 28, 12)

export function addDays(date: Date, amount: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return next
}

export function toKey(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isSameDay(a: Date, b: Date) {
  return toKey(a) === toKey(b)
}

type SeedCell = string | string[] | undefined
type SeedRow = [SeedCell, SeedCell, SeedCell, SeedCell]

const SEED: Record<number, SeedRow> = {
  [-3]: [['overnight-oats', 'cappuccino'], 'lentil-soup', 'roast-chicken', 'hummus'],
  [-2]: [['pancakes', 'orange-juice'], 'tuna-salad', 'mushroom-pasta', 'edamame'],
  [-1]: ['shakshuka', 'grain-bowl', 'beef-chili', ['cottage-berries', 'matcha-latte']],
  0: [['yogurt-bowl', 'cappuccino'], 'chicken-quinoa', 'turkey-meatballs', 'clementines'],
  1: [['omelette', 'cappuccino'], 'caesar-wrap', 'honey-salmon', 'energy-bites'],
  2: ['overnight-oats', 'lentil-soup', 'tofu-stir-fry', undefined],
  3: [['shakshuka', 'orange-juice'], undefined, 'beef-chili', ['cottage-berries', 'cappuccino']],
  4: ['yogurt-bowl', 'grain-bowl', undefined, 'hummus'],
  5: ['pancakes', undefined, 'roast-chicken', undefined],
  6: [undefined, 'tuna-salad', undefined, 'berry-smoothie'],
}

const SEED_PORTIONS: Record<string, number> = {
  '1-Dinner-0': 1.5,
  '3-Dinner-0': 1.5,
}

export function createSeedPlan(): MealPlan {
  const plan: MealPlan = {}
  for (const [offset, row] of Object.entries(SEED)) {
    const key = toKey(addDays(TODAY, Number(offset)))
    const day: DayPlan = {}
    MEAL_SLOTS.forEach((slot, index) => {
      const cell = row[index]
      if (!cell) return
      const ids = Array.isArray(cell) ? cell : [cell]
      day[slot] = ids.map((recipeId, i) => ({
        id: `${key}-${slot}-${i}`,
        recipeId,
        portion: SEED_PORTIONS[`${offset}-${slot}-${i}`] ?? 1,
      }))
    })
    plan[key] = day
  }
  return plan
}
