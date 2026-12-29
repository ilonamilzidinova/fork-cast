import { describe, it, expect } from 'vitest';
import { calculateMacrosForWeight } from './nutrition';

describe('calculateMacrosForWeight', () => {
  const chickenBreast = {
    calories: 113,
    protein: 23.6,
    fats: 1.9,
    carbs: 0.4,
  };

  it('calculates accurate macros for a 150g portion', () => {
    const result = calculateMacrosForWeight(chickenBreast, 150);

    expect(result).toEqual({
      calories: 170,
      protein: 35.4,
      fats: 2.9,
      carbs: 0.6,
    });
  });

  it('returns zero macros for zero or negative weight', () => {
    expect(calculateMacrosForWeight(chickenBreast, 0)).toEqual({
      calories: 0,
      protein: 0,
      fats: 0,
      carbs: 0,
    });

    expect(calculateMacrosForWeight(chickenBreast, -50)).toEqual({
      calories: 0,
      protein: 0,
      fats: 0,
      carbs: 0,
    });
  });
});
