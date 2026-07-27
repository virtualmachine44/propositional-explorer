import { Formula } from './Formula';
import { SelectedTruthValue } from '../store/allValuationsSlice';

export type Valuation = Record<string, boolean>;

export interface ValidationResult {
  rowIndex: number;
  isValid: boolean;
  userSelections: SelectedTruthValue[];
  correctValues: boolean[];
  incorrectCells: number[];
}

export const generateAllValuations = (atoms: string[]): Valuation[] => {
  if (atoms.length === 0) return [];
  
  const valuations: Valuation[] = [];
  const count = Math.pow(2, atoms.length);
  
  for (let i = 0; i < count; i++) {
    const valuation: Valuation = {};
    for (let j = 0; j < atoms.length; j++) {
      valuation[atoms[j]] = !!(i & (1 << (atoms.length - 1 - j)));
    }
    valuations.push(valuation);
  }
  return valuations;
};

export const evaluateFormula = (formula: Formula | null | undefined, valuation: Valuation): boolean | { error: string } => {
  try {
    if (!formula) {
      return { error: 'Formula is undefined.' };
    }
    if (!valuation) {
      return { error: 'Valuation is undefined' };
    }
    return formula.isTrue(valuation);
  } catch (error) {
    console.error("Error in evaluateFormula:", error);
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: 'Unknown error evaluating formula' };
  }
};