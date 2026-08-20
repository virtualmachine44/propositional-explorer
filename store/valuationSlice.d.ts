import { RootState } from './store';
import { z } from 'zod';
export declare const valuationSliceSchema: z.ZodObject<{
    valuation: z.ZodRecord<z.ZodString, z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
export type ValuationState = z.infer<typeof valuationSliceSchema>;
export declare const initializeValuation: import('@reduxjs/toolkit').ActionCreatorWithPayload<string[], "valuation/initializeValuation">, updateValuation: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    atom: string;
    value: boolean | null;
}, "valuation/updateValuation">, recollectAtomsInValuation: import('@reduxjs/toolkit').ActionCreatorWithPayload<string[], "valuation/recollectAtomsInValuation">;
export declare const selectValuation: (state: RootState) => Record<string, boolean | null>;
declare const _default: import('redux').Reducer<{
    valuation: Record<string, boolean | null>;
}>;
export default _default;
