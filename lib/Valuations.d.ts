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
export declare const generateAllValuations: (atoms: string[]) => Valuation[];
export declare const evaluateFormula: (formula: Formula | null | undefined, valuation: Valuation) => boolean | {
    error: string;
};
