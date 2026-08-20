import { z } from 'zod';
export declare const AppStateSchema: z.ZodObject<{
    language: z.ZodObject<{
        constants: z.ZodString;
        predicates: z.ZodString;
    }, z.core.$strip>;
    formulas: z.ZodObject<{
        formulas: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            truthValue: z.ZodString;
            game: z.ZodArray<z.ZodObject<{
                turn: z.ZodEnum<typeof import('./store/formulasSlice').GamePlayer>;
                selectedSubformulaIndex: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    valuation: z.ZodObject<{
        valuation: z.ZodRecord<z.ZodString, z.ZodNullable<z.ZodBoolean>>;
    }, z.core.$strip>;
    tabs: z.ZodObject<{
        activeTab: z.ZodEnum<typeof import('./store/tabsSlice').TabType>;
    }, z.core.$strip>;
    allValuations: z.ZodOptional<z.ZodObject<{
        inputTable: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodObject<{
            value: z.ZodEnum<{
                true: "true";
                false: "false";
                none: "none";
            }>;
            displayCorrectness: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>>;
        isTableChecked: z.ZodBoolean;
        checkedRows: z.ZodArray<z.ZodNumber>;
        currentExploredRow: z.ZodNullable<z.ZodNumber>;
        checkedColumns: z.ZodArray<z.ZodNumber>;
        displayFormulas: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type AppState = z.infer<typeof AppStateSchema>;
