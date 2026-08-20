declare const combinedReducer: import('redux').Reducer<{
    language: {
        constants: string;
        predicates: string;
    };
    formulas: {
        formulas: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: import('./formulasSlice').GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }[];
    };
    valuation: {
        valuation: Record<string, boolean | null>;
    };
    tabs: {
        activeTab: import('./tabsSlice').TabType;
    };
    allValuations: {
        inputTable: Record<string, Record<string, {
            value: "true" | "false" | "none";
            displayCorrectness: boolean;
        }>>;
        isTableChecked: boolean;
        checkedRows: number[];
        currentExploredRow: number | null;
        checkedColumns: number[];
        displayFormulas: boolean;
    };
}, import('redux').UnknownAction, Partial<{
    language: {
        constants: string;
        predicates: string;
    } | undefined;
    formulas: {
        formulas: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: import('./formulasSlice').GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }[];
    } | undefined;
    valuation: {
        valuation: Record<string, boolean | null>;
    } | undefined;
    tabs: {
        activeTab: import('./tabsSlice').TabType;
    } | undefined;
    allValuations: {
        inputTable: Record<string, Record<string, {
            value: "true" | "false" | "none";
            displayCorrectness: boolean;
        }>>;
        isTableChecked: boolean;
        checkedRows: number[];
        currentExploredRow: number | null;
        checkedColumns: number[];
        displayFormulas: boolean;
    } | undefined;
}>>;
export declare const rootReducer: (state: any, action: any) => any;
export declare const createStore: () => import('@reduxjs/toolkit').EnhancedStore<any, any, import('@reduxjs/toolkit').Tuple<[import('redux').StoreEnhancer<{
    dispatch: import('redux-thunk').ThunkDispatch<any, undefined, import('redux').UnknownAction>;
}>, import('redux').StoreEnhancer]>>;
declare const store: import('@reduxjs/toolkit').EnhancedStore<any, any, import('@reduxjs/toolkit').Tuple<[import('redux').StoreEnhancer<{
    dispatch: import('redux-thunk').ThunkDispatch<any, undefined, import('redux').UnknownAction>;
}>, import('redux').StoreEnhancer]>>;
export default store;
export type RootState = ReturnType<typeof combinedReducer>;
export type AppDispatch = typeof store.dispatch;
