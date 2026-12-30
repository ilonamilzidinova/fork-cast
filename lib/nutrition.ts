import type { DayPlan } from './meal-data';

/**
 * Energy in kcal, the rest in grams. The type does not say what amount the values
 * refer to, so name it where it matters: products are `per100g`, recipes `perServing`.
 */
export type Macros = {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
};

function roundToOneDecimal(value: number): number {
  return Math.round(Number((value * 10).toFixed(6))) / 10;
}

/**
 * Calculates macronutrients for a specific ingredient weight based on per-100g values.
 */
export function calculateMacrosForWeight(
  per100g: Macros,
  weightGrams: number
): Macros {
  if (weightGrams <= 0) {
    return { kcal: 0, protein: 0, fat: 0, carbs: 0 };
  }

  const ratio = weightGrams / 100;

  return {
    kcal: Math.round(per100g.kcal * ratio),
    protein: roundToOneDecimal(per100g.protein * ratio),
    fat: roundToOneDecimal(per100g.fat * ratio),
    carbs: roundToOneDecimal(per100g.carbs * ratio),
  };
}

/**
 * Scales per-serving macros by a portion multiplier, rounding to whole units.
 */
export function scaleMacros(perServing: Macros, portion: number): Macros {
  if (portion <= 0) {
    return { kcal: 0, protein: 0, fat: 0, carbs: 0 };
  }

  return {
    kcal: Math.round(perServing.kcal * portion),
    protein: Math.round(perServing.protein * portion),
    fat: Math.round(perServing.fat * portion),
    carbs: Math.round(perServing.carbs * portion),
  };
}

export function sumMacros(entries: readonly Macros[]): Macros {
  return entries.reduce<Macros>(
    (total, entry) => ({
      kcal: total.kcal + entry.kcal,
      protein: total.protein + entry.protein,
      fat: total.fat + entry.fat,
      carbs: total.carbs + entry.carbs,
    }),
    { kcal: 0, protein: 0, fat: 0, carbs: 0 }
  );
}

/**
 * Totals a day's planned meals. Each portion is rounded before summing so the
 * day total always equals the sum of the values shown on the meal cards.
 * Meals whose recipe cannot be resolved are skipped.
 */
export function sumDay(
  day: DayPlan | undefined,
  resolveRecipe: (recipeId: string) => Macros | undefined
): Macros {
  const meals = Object.values(day ?? {}).flatMap((slotMeals) => slotMeals ?? []);

  return sumMacros(
    meals.flatMap((meal) => {
      const recipe = resolveRecipe(meal.recipeId);
      return recipe ? [scaleMacros(recipe, meal.portion)] : [];
    })
  );
}
