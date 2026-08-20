import { AppComponent, prepare } from './AppComponent';
declare const _default: {
    AppComponent: typeof AppComponent;
    prepare: typeof prepare;
    AppStateSchema: import('zod').ZodObject<{
        language: import('zod').ZodObject<{
            constants: import('zod').ZodString;
            predicates: import('zod').ZodString;
        }, import('zod/v4/core').$strip>;
        formulas: import('zod').ZodObject<{
            formulas: import('zod').ZodArray<import('zod').ZodObject<{
                name: import('zod').ZodString;
                value: import('zod').ZodString;
                truthValue: import('zod').ZodString;
                game: import('zod').ZodArray<import('zod').ZodObject<{
                    turn: import('zod').ZodEnum<typeof import('./store/formulasSlice').GamePlayer>;
                    selectedSubformulaIndex: import('zod').ZodNumber;
                }, import('zod/v4/core').$strip>>;
            }, import('zod/v4/core').$strip>>;
        }, import('zod/v4/core').$strip>;
        valuation: import('zod').ZodObject<{
            valuation: import('zod').ZodRecord<import('zod').ZodString, import('zod').ZodNullable<import('zod').ZodBoolean>>;
        }, import('zod/v4/core').$strip>;
        tabs: import('zod').ZodObject<{
            activeTab: import('zod').ZodEnum<typeof import('./store/tabsSlice').TabType>;
        }, import('zod/v4/core').$strip>;
        allValuations: import('zod').ZodOptional<import('zod').ZodObject<{
            inputTable: import('zod').ZodRecord<import('zod').ZodString, import('zod').ZodRecord<import('zod').ZodString, import('zod').ZodObject<{
                value: import('zod').ZodEnum<{
                    true: "true";
                    false: "false";
                    none: "none";
                }>;
                displayCorrectness: import('zod').ZodDefault<import('zod').ZodBoolean>;
            }, import('zod/v4/core').$strip>>>;
            isTableChecked: import('zod').ZodBoolean;
            checkedRows: import('zod').ZodArray<import('zod').ZodNumber>;
            currentExploredRow: import('zod').ZodNullable<import('zod').ZodNumber>;
            checkedColumns: import('zod').ZodArray<import('zod').ZodNumber>;
            displayFormulas: import('zod').ZodBoolean;
        }, import('zod/v4/core').$strip>>;
    }, import('zod/v4/core').$strip>;
};
export default _default;
