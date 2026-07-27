import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';
import { Valuation } from '../lib/Formula';
import { z } from 'zod';

export const valuationSliceSchema = z.object({
  valuation: z.record(
    z.string(),
    z.boolean().nullable()
  ),
});

export type ValuationState = z.infer<typeof valuationSliceSchema>;

const initialState: ValuationState = {
  valuation: {},
};

const valuationSlice = createSlice({
  name: 'valuation',
  initialState,
  reducers: {
    initializeValuation(state, action: PayloadAction<string[]>) {
      const atoms = action.payload;
      const initValuation: Valuation = {};
      atoms.forEach((atom) => {
        initValuation[atom] = null;
      });
      state.valuation = initValuation;
    },
    updateValuation(state, action: PayloadAction<{ atom: string; value: boolean | null }>) {
      state.valuation[action.payload.atom] = action.payload.value;
    },
    recollectAtomsInValuation: (state, action: PayloadAction<string[]>) => {
        const currentAtoms = action.payload;
        const currentKeys = Object.keys(state.valuation).sort();
        const sortedAtoms = [...currentAtoms].sort();
  
        if (currentKeys.length === sortedAtoms.length &&
            currentKeys.every((key, i) => key === sortedAtoms[i])) {
          return;
        }
        
        const newValuation: Valuation = {};
        currentAtoms.forEach(atom => {
          newValuation[atom] = state.valuation[atom] !== undefined 
            ? state.valuation[atom] 
            : null;
        });
        state.valuation = newValuation;
    },
  }
});

export const { initializeValuation, updateValuation, recollectAtomsInValuation } = valuationSlice.actions;

export const selectValuation = (state: RootState) => state.valuation.valuation;

export default valuationSlice.reducer;