import { describe, it, expect } from 'vitest';
import type { DayPlan } from './meal-data';
import { calculateMacrosForWeight, scaleMacros, sumDay, sumMacros, type Macros } from './nutrition';

describe('calculateMacrosForWeight', () => {
  const chickenBreast: Macros = {
    kcal: 113,
    protein: 23.6,
    fat: 1.9,
    carbs: 0.4,
  };

  it('calculates accurate macros for a 150g portion', () => {
    const result = calculateMacrosForWeight(chickenBreast, 150);

    expect(result).toEqual({
      kcal: 170,
      protein: 35.4,
      fat: 2.9,
      carbs: 0.6,
    });
  });

  it('returns zero macros for zero or negative weight', () => {
    expect(calculateMacrosForWeight(chickenBreast, 0)).toEqual({
      kcal: 0,
      protein: 0,
      fat: 0,
      carbs: 0,
    });

    expect(calculateMacrosForWeight(chickenBreast, -50)).toEqual({
      kcal: 0,
      protein: 0,
      fat: 0,
      carbs: 0,
    });
  });
});

const ZERO: Macros = { kcal: 0, protein: 0, fat: 0, carbs: 0 };

describe('scaleMacros', () => {
  const meal: Macros = { kcal: 381, protein: 25, fat: 14, carbs: 40 };

  it('returns the same values for a single portion', () => {
    expect(scaleMacros(meal, 1)).toEqual(meal);
  });

  it('scales fractional portions and rounds half up to whole units', () => {
    expect(scaleMacros(meal, 0.5)).toEqual({ kcal: 191, protein: 13, fat: 7, carbs: 20 });
    expect(scaleMacros(meal, 1.5)).toEqual({ kcal: 572, protein: 38, fat: 21, carbs: 60 });
  });

  it('returns zero macros for zero or negative portions', () => {
    expect(scaleMacros(meal, 0)).toEqual(ZERO);
    expect(scaleMacros(meal, -1)).toEqual(ZERO);
  });

  it('drops non-macro fields from the source object', () => {
    const recipe = { ...meal, id: 'soup', title: 'Soup' };

    expect(scaleMacros(recipe, 2)).toEqual({ kcal: 762, protein: 50, fat: 28, carbs: 80 });
  });
});

describe('sumMacros', () => {
  it('returns zero macros for an empty list', () => {
    expect(sumMacros([])).toEqual(ZERO);
  });

  it('sums each macro independently without mutating the inputs', () => {
    const first: Macros = { kcal: 100, protein: 10, fat: 1, carbs: 5 };
    const second: Macros = { kcal: 250, protein: 20, fat: 2, carbs: 30 };

    expect(sumMacros([first, second])).toEqual({ kcal: 350, protein: 30, fat: 3, carbs: 35 });
    expect(first).toEqual({ kcal: 100, protein: 10, fat: 1, carbs: 5 });
  });
});

describe('sumDay', () => {
  const recipes: Record<string, Macros> = {
    oats: { kcal: 301, protein: 11, fat: 7, carbs: 51 },
    coffee: { kcal: 110, protein: 6, fat: 6, carbs: 8 },
  };
  const resolveRecipe = (id: string): Macros | undefined => recipes[id];

  it('returns zero macros for a missing or empty day', () => {
    expect(sumDay(undefined, resolveRecipe)).toEqual(ZERO);
    expect(sumDay({}, resolveRecipe)).toEqual(ZERO);
  });

  it('sums every item across slots, applying portions', () => {
    const day: DayPlan = {
      Breakfast: [
        { id: '1', recipeId: 'oats', portion: 2 },
        { id: '2', recipeId: 'coffee', portion: 1 },
      ],
      Snack: [{ id: '3', recipeId: 'coffee', portion: 0.5 }],
    };

    expect(sumDay(day, resolveRecipe)).toEqual({ kcal: 767, protein: 31, fat: 23, carbs: 114 });
  });

  it('rounds each portion before summing so the total matches the meal cards', () => {
    const day: DayPlan = {
      Breakfast: [{ id: '1', recipeId: 'oats', portion: 0.5 }],
      Dinner: [{ id: '2', recipeId: 'oats', portion: 0.5 }],
    };

    expect(sumDay(day, resolveRecipe)).toEqual({ kcal: 302, protein: 12, fat: 8, carbs: 52 });
  });

  it('skips unknown recipes and slots explicitly set to undefined', () => {
    const day: DayPlan = {
      Breakfast: undefined,
      Lunch: [
        { id: '1', recipeId: 'deleted', portion: 1 },
        { id: '2', recipeId: 'coffee', portion: 1 },
      ],
    };

    expect(sumDay(day, resolveRecipe)).toEqual(recipes.coffee);
  });
});
