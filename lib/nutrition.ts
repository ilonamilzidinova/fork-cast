export interface MacroNutrients {
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
}

function roundToOneDecimal(value: number): number {
  return Math.round(Number((value * 10).toFixed(6))) / 10;
}

/**
 * Calculates macronutrients for a specific ingredient weight based on per-100g values.
 */
export function calculateMacrosForWeight(
  per100g: MacroNutrients,
  weightGrams: number
): MacroNutrients {
  if (weightGrams <= 0) {
    return { calories: 0, protein: 0, fats: 0, carbs: 0 };
  }

  const ratio = weightGrams / 100;

  return {
    calories: Math.round(per100g.calories * ratio),
    protein: roundToOneDecimal(per100g.protein * ratio),
    fats: roundToOneDecimal(per100g.fats * ratio),
    carbs: roundToOneDecimal(per100g.carbs * ratio),
  };
}
