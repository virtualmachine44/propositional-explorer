import { SyntaxError } from '@fmfi-uk-1-ain-412/js-fol-parser';
import { RootState } from './store';
import { z } from 'zod';
export declare const languageSliceSchema: z.ZodObject<{
    constants: z.ZodString;
    predicates: z.ZodString;
}, z.core.$strip>;
export type LanguageState = z.infer<typeof languageSliceSchema>;
export declare const updateCValue: import('@reduxjs/toolkit').ActionCreatorWithPayload<string, "language/updateCValue">, updatePValue: import('@reduxjs/toolkit').ActionCreatorWithPayload<string, "language/updatePValue">;
export declare const selectConstants: (state: RootState) => string;
export declare const selectPredicates: (state: RootState) => string;
export declare const selectParsedConstants: ((state: {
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
}) => {
    constants: string[];
    error: null;
} | {
    constants: null;
    error: SyntaxError;
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string) => {
        constants: string[];
        error: null;
    } | {
        constants: null;
        error: SyntaxError;
    };
    memoizedResultFunc: ((resultFuncArgs_0: string) => {
        constants: string[];
        error: null;
    } | {
        constants: null;
        error: SyntaxError;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        constants: string[];
        error: null;
    } | {
        constants: null;
        error: SyntaxError;
    };
    dependencies: [(state: RootState) => string];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectParsedPredicates: ((state: {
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
}) => {
    predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
    error: null;
} | {
    predicates: null;
    error: SyntaxError;
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string) => {
        predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
        error: null;
    } | {
        predicates: null;
        error: SyntaxError;
    };
    memoizedResultFunc: ((resultFuncArgs_0: string) => {
        predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
        error: null;
    } | {
        predicates: null;
        error: SyntaxError;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
        error: null;
    } | {
        predicates: null;
        error: SyntaxError;
    };
    dependencies: [(state: RootState) => string];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectLanguage: ((state: {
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
}) => {
    language: null;
    factories: null;
    error: SyntaxError | null;
} | {
    language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, import('../lib/Formula').Formula>;
    error: null;
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        constants: string[];
        error: null;
    } | {
        constants: null;
        error: SyntaxError;
    }, resultFuncArgs_1: {
        predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
        error: null;
    } | {
        predicates: null;
        error: SyntaxError;
    }) => {
        language: null;
        factories: null;
        error: SyntaxError | null;
    } | {
        language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, import('../lib/Formula').Formula>;
        error: null;
    };
    memoizedResultFunc: ((resultFuncArgs_0: {
        constants: string[];
        error: null;
    } | {
        constants: null;
        error: SyntaxError;
    }, resultFuncArgs_1: {
        predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
        error: null;
    } | {
        predicates: null;
        error: SyntaxError;
    }) => {
        language: null;
        factories: null;
        error: SyntaxError | null;
    } | {
        language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, import('../lib/Formula').Formula>;
        error: null;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        language: null;
        factories: null;
        error: SyntaxError | null;
    } | {
        language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, import('../lib/Formula').Formula>;
        error: null;
    };
    dependencies: [((state: {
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
    }) => {
        constants: string[];
        error: null;
    } | {
        constants: null;
        error: SyntaxError;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: string) => {
            constants: string[];
            error: null;
        } | {
            constants: null;
            error: SyntaxError;
        };
        memoizedResultFunc: ((resultFuncArgs_0: string) => {
            constants: string[];
            error: null;
        } | {
            constants: null;
            error: SyntaxError;
        }) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => {
            constants: string[];
            error: null;
        } | {
            constants: null;
            error: SyntaxError;
        };
        dependencies: [(state: RootState) => string];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }, ((state: {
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
    }) => {
        predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
        error: null;
    } | {
        predicates: null;
        error: SyntaxError;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: string) => {
            predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
            error: null;
        } | {
            predicates: null;
            error: SyntaxError;
        };
        memoizedResultFunc: ((resultFuncArgs_0: string) => {
            predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
            error: null;
        } | {
            predicates: null;
            error: SyntaxError;
        }) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => {
            predicates: import('@fmfi-uk-1-ain-412/js-fol-parser').SymbolWithArity[];
            error: null;
        } | {
            predicates: null;
            error: SyntaxError;
        };
        dependencies: [(state: RootState) => string];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
declare const _default: import('redux').Reducer<{
    constants: string;
    predicates: string;
}>;
export default _default;
