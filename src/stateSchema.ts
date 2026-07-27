import { z } from 'zod';
import { languageSliceSchema } from './store/languageSlice';
import { formulasSliceSchema } from './store/formulasSlice';
import { valuationSliceSchema } from './store/valuationSlice';
import { tabsSliceSchema } from './store/tabsSlice';
import { allValuationsSliceSchema } from './store/allValuationsSlice';

export const AppStateSchema = z.object({
  language: languageSliceSchema,
  formulas: formulasSliceSchema,
  valuation: valuationSliceSchema,
  tabs: tabsSliceSchema,
  allValuations: allValuationsSliceSchema.optional(),
});

export type AppState = z.infer<typeof AppStateSchema>;