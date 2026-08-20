import { RootState } from './store';
import { SyntaxError } from '@fmfi-uk-1-ain-412/js-fol-parser';
import { Formula, Valuation } from '../lib/Formula';
import { z } from 'zod';
export declare enum GamePlayer {
    PLAYER = "player",
    WORLD = "world"
}
export declare const gameStepSchema: z.ZodObject<{
    turn: z.ZodEnum<typeof GamePlayer>;
    selectedSubformulaIndex: z.ZodNumber;
}, z.core.$strip>;
export declare const formulaStateSchema: z.ZodObject<{
    name: z.ZodString;
    value: z.ZodString;
    truthValue: z.ZodString;
    game: z.ZodArray<z.ZodObject<{
        turn: z.ZodEnum<typeof GamePlayer>;
        selectedSubformulaIndex: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const formulasSliceSchema: z.ZodObject<{
    formulas: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        value: z.ZodString;
        truthValue: z.ZodString;
        game: z.ZodArray<z.ZodObject<{
            turn: z.ZodEnum<typeof GamePlayer>;
            selectedSubformulaIndex: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type GameStep = z.infer<typeof gameStepSchema>;
export type FormulaState = z.infer<typeof formulaStateSchema>;
export type FormulasState = z.infer<typeof formulasSliceSchema>;
export declare const addFormulaField: import('@reduxjs/toolkit').ActionCreatorWithoutPayload<"formulas/addFormulaField">, removeFormulaField: import('@reduxjs/toolkit').ActionCreatorWithPayload<number, "formulas/removeFormulaField">, updateFormulaValue: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    index: number;
    value: string;
}, "formulas/updateFormulaValue">, updateDropdownValue: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    index: number;
    value: string;
}, "formulas/updateDropdownValue">, addGameStep: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    index: number;
    step: GameStep;
}, "formulas/addGameStep">, continueGameStep: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    index: number;
    turn: GamePlayer;
    randomSubFIndex: number;
}, "formulas/continueGameStep">, changeGameStep: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    formulaIndex: number;
    stepIndex: number;
}, "formulas/changeGameStep">, truncateGameAt: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    index: number;
    uptoStepIndex: number;
}, "formulas/truncateGameAt">, addFormulaFromContext: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    name: string;
    value: string;
}, "formulas/addFormulaFromContext">, setFormulaTruthValue: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    index: number;
    value: string;
}, "formulas/setFormulaTruthValue">;
export interface ParsedFormulaWithValue {
    parsedFormula?: Formula;
    truthValue?: boolean | null;
    error?: SyntaxError;
}
export declare const selectParsedFormula: ((state: {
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
                turn: GamePlayer;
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
}, index: number) => ParsedFormulaWithValue) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }, resultFuncArgs_1: {
        language: null;
        factories: null;
        error: SyntaxError | null;
    } | {
        language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
        error: null;
    }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
    memoizedResultFunc: ((resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }, resultFuncArgs_1: {
        language: null;
        factories: null;
        error: SyntaxError | null;
    } | {
        language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
        error: null;
    }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => ParsedFormulaWithValue;
    dependencies: [(state: RootState, index: number) => {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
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
                    turn: GamePlayer;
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
        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                        turn: GamePlayer;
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
                        turn: GamePlayer;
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
    }, (_state: RootState, index: number) => number];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectAtoms: ((state: {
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
                turn: GamePlayer;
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
    type: string;
    data: string[];
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: number, resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
        type: string;
        data: string[];
    };
    memoizedResultFunc: ((resultFuncArgs_0: number, resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
        type: string;
        data: string[];
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        type: string;
        data: string[];
    };
    dependencies: [(state: RootState) => number, (state: RootState) => {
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
                    turn: GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectAtomsFilteredVerOne: ((state: {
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
                turn: GamePlayer;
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
}) => string[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        type: string;
        data: string[];
    }) => string[];
    memoizedResultFunc: ((resultFuncArgs_0: {
        type: string;
        data: string[];
    }) => string[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => string[];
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
                    turn: GamePlayer;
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
        type: string;
        data: string[];
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: number, resultFuncArgs_1: {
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
                        turn: GamePlayer;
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
            type: string;
            data: string[];
        };
        memoizedResultFunc: ((resultFuncArgs_0: number, resultFuncArgs_1: {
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
                        turn: GamePlayer;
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
            type: string;
            data: string[];
        }) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => {
            type: string;
            data: string[];
        };
        dependencies: [(state: RootState) => number, (state: RootState) => {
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
                        turn: GamePlayer;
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
        }];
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
export declare const selectAtomsFiltered: ((state: {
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
                turn: GamePlayer;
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
}) => string[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: number, resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
    }) => string[];
    memoizedResultFunc: ((resultFuncArgs_0: number, resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
    }) => string[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => string[];
    dependencies: [(state: RootState) => number, (state: RootState) => {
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
                    turn: GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectFormulaEvaluation: ((state: {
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
                turn: GamePlayer;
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
}, index: number) => unknown) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: Record<string, boolean | null>) => unknown;
    memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: Record<string, boolean | null>) => unknown) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => unknown;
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
                    turn: GamePlayer;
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
    }, index: number) => ParsedFormulaWithValue) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }, resultFuncArgs_1: {
            language: null;
            factories: null;
            error: SyntaxError | null;
        } | {
            language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
            error: null;
        }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
        memoizedResultFunc: ((resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }, resultFuncArgs_1: {
            language: null;
            factories: null;
            error: SyntaxError | null;
        } | {
            language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
            error: null;
        }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ParsedFormulaWithValue;
        dependencies: [(state: RootState, index: number) => {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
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
                        turn: GamePlayer;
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
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                            turn: GamePlayer;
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
                            turn: GamePlayer;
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
        }, (_state: RootState, index: number) => number];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }, (state: RootState) => Record<string, boolean | null>];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectValuationCheck: ((state: {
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
                turn: GamePlayer;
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
}, index: number) => any) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: any) => any;
    memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: any) => any) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => any;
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
                    turn: GamePlayer;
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
    }, index: number) => ParsedFormulaWithValue) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }, resultFuncArgs_1: {
            language: null;
            factories: null;
            error: SyntaxError | null;
        } | {
            language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
            error: null;
        }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
        memoizedResultFunc: ((resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }, resultFuncArgs_1: {
            language: null;
            factories: null;
            error: SyntaxError | null;
        } | {
            language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
            error: null;
        }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ParsedFormulaWithValue;
        dependencies: [(state: RootState, index: number) => {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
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
                        turn: GamePlayer;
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
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                            turn: GamePlayer;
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
                            turn: GamePlayer;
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
        }, (_state: RootState, index: number) => number];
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
                    turn: GamePlayer;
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
    }, index: number) => unknown) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: Record<string, boolean | null>) => unknown;
        memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: Record<string, boolean | null>) => unknown) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => unknown;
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
                        turn: GamePlayer;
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
        }, index: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ParsedFormulaWithValue;
            dependencies: [(state: RootState, index: number) => {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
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
                            turn: GamePlayer;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                                turn: GamePlayer;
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
                                turn: GamePlayer;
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
            }, (_state: RootState, index: number) => number];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            memoize: typeof import('reselect').weakMapMemoize;
            argsMemoize: typeof import('reselect').weakMapMemoize;
        }, (state: RootState) => Record<string, boolean | null>];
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
export declare const selectLastSubsf: ((state: {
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
                turn: GamePlayer;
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
}, index: number) => never[] | {
    sign: boolean | undefined;
    f: Formula;
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
        turn: GamePlayer;
        selectedSubformulaIndex: number;
    }[]) => never[] | {
        sign: boolean | undefined;
        f: Formula;
    };
    memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
        turn: GamePlayer;
        selectedSubformulaIndex: number;
    }[]) => never[] | {
        sign: boolean | undefined;
        f: Formula;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => never[] | {
        sign: boolean | undefined;
        f: Formula;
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
                    turn: GamePlayer;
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
    }, index: number) => ParsedFormulaWithValue) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }, resultFuncArgs_1: {
            language: null;
            factories: null;
            error: SyntaxError | null;
        } | {
            language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
            error: null;
        }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
        memoizedResultFunc: ((resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }, resultFuncArgs_1: {
            language: null;
            factories: null;
            error: SyntaxError | null;
        } | {
            language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
            error: null;
        }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ParsedFormulaWithValue;
        dependencies: [(state: RootState, index: number) => {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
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
                        turn: GamePlayer;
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
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                            turn: GamePlayer;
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
                            turn: GamePlayer;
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
        }, (_state: RootState, index: number) => number];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }, (state: RootState, index: number) => {
        turn: GamePlayer;
        selectedSubformulaIndex: number;
    }[]];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectGameLog: ((state: {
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
                turn: GamePlayer;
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
}, index: number) => {
    turn: GamePlayer;
    sign: boolean | undefined;
    f: Formula;
}[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
        turn: GamePlayer;
        selectedSubformulaIndex: number;
    }[]) => {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[];
    memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
        turn: GamePlayer;
        selectedSubformulaIndex: number;
    }[]) => {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[];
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
                    turn: GamePlayer;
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
    }, index: number) => ParsedFormulaWithValue) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }, resultFuncArgs_1: {
            language: null;
            factories: null;
            error: SyntaxError | null;
        } | {
            language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
            error: null;
        }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
        memoizedResultFunc: ((resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }, resultFuncArgs_1: {
            language: null;
            factories: null;
            error: SyntaxError | null;
        } | {
            language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
            error: null;
        }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ParsedFormulaWithValue;
        dependencies: [(state: RootState, index: number) => {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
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
                        turn: GamePlayer;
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
            factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                            turn: GamePlayer;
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
                            turn: GamePlayer;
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
        }, (_state: RootState, index: number) => number];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }, (state: RootState, index: number) => {
        turn: GamePlayer;
        selectedSubformulaIndex: number;
    }[]];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
interface PrepareNextStepResult {
    result?: 'Win' | 'Loss';
    turn?: GamePlayer;
    subformulas?: {
        sign: boolean;
        f: Formula;
    }[];
    subformulaIndex?: number;
    error?: string;
}
export declare const selectPrepareNextStep: ((state: {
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
                turn: GamePlayer;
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
}, index: number) => PrepareNextStepResult | null) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[], resultFuncArgs_1: Record<string, boolean | null>, resultFuncArgs_2: any) => PrepareNextStepResult | null;
    memoizedResultFunc: ((resultFuncArgs_0: {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[], resultFuncArgs_1: Record<string, boolean | null>, resultFuncArgs_2: any) => PrepareNextStepResult | null) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => PrepareNextStepResult | null;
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
                    turn: GamePlayer;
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
    }, index: number) => {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]) => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[];
        memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]) => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[];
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
                        turn: GamePlayer;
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
        }, index: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ParsedFormulaWithValue;
            dependencies: [(state: RootState, index: number) => {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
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
                            turn: GamePlayer;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                                turn: GamePlayer;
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
                                turn: GamePlayer;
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
            }, (_state: RootState, index: number) => number];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            memoize: typeof import('reselect').weakMapMemoize;
            argsMemoize: typeof import('reselect').weakMapMemoize;
        }, (state: RootState, index: number) => {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }, (state: RootState) => Record<string, boolean | null>, ((state: {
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
                    turn: GamePlayer;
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
    }, index: number) => any) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: any) => any;
        memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: any) => any) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => any;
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
                        turn: GamePlayer;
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
        }, index: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ParsedFormulaWithValue;
            dependencies: [(state: RootState, index: number) => {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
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
                            turn: GamePlayer;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                                turn: GamePlayer;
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
                                turn: GamePlayer;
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
            }, (_state: RootState, index: number) => number];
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
                        turn: GamePlayer;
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
        }, index: number) => unknown) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: Record<string, boolean | null>) => unknown;
            memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: Record<string, boolean | null>) => unknown) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => unknown;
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
                            turn: GamePlayer;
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
            }, index: number) => ParsedFormulaWithValue) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: GamePlayer;
                        selectedSubformulaIndex: number;
                    }[];
                }, resultFuncArgs_1: {
                    language: null;
                    factories: null;
                    error: SyntaxError | null;
                } | {
                    language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                    error: null;
                }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
                memoizedResultFunc: ((resultFuncArgs_0: {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: GamePlayer;
                        selectedSubformulaIndex: number;
                    }[];
                }, resultFuncArgs_1: {
                    language: null;
                    factories: null;
                    error: SyntaxError | null;
                } | {
                    language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                    error: null;
                }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ParsedFormulaWithValue;
                dependencies: [(state: RootState, index: number) => {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: GamePlayer;
                        selectedSubformulaIndex: number;
                    }[];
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
                                turn: GamePlayer;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                                    turn: GamePlayer;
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
                                    turn: GamePlayer;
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
                }, (_state: RootState, index: number) => number];
                recomputations: () => number;
                resetRecomputations: () => void;
                dependencyRecomputations: () => number;
                resetDependencyRecomputations: () => void;
            } & {
                memoize: typeof import('reselect').weakMapMemoize;
                argsMemoize: typeof import('reselect').weakMapMemoize;
            }, (state: RootState) => Record<string, boolean | null>];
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectGameValidation: ((state: {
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
                turn: GamePlayer;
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
}, index: number) => boolean) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[], resultFuncArgs_1: Record<string, boolean | null>) => boolean;
    memoizedResultFunc: ((resultFuncArgs_0: {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[], resultFuncArgs_1: Record<string, boolean | null>) => boolean) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => boolean;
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
                    turn: GamePlayer;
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
    }, index: number) => {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]) => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[];
        memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]) => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[];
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
                        turn: GamePlayer;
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
        }, index: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ParsedFormulaWithValue;
            dependencies: [(state: RootState, index: number) => {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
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
                            turn: GamePlayer;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                                turn: GamePlayer;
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
                                turn: GamePlayer;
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
            }, (_state: RootState, index: number) => number];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            memoize: typeof import('reselect').weakMapMemoize;
            argsMemoize: typeof import('reselect').weakMapMemoize;
        }, (state: RootState, index: number) => {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }, (state: RootState) => Record<string, boolean | null>];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare function nextStepOptions(gameLogFormula: {
    turn: GamePlayer;
    sign: boolean;
    f: Formula;
}, valuationMap: Valuation, valuationResult: any): PrepareNextStepResult | null;
export declare const selectPrepareNextStep2: ((state: {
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
                turn: GamePlayer;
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
}, index: number) => PrepareNextStepResult | null) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[], resultFuncArgs_1: Record<string, boolean | null>, resultFuncArgs_2: any) => PrepareNextStepResult | null;
    memoizedResultFunc: ((resultFuncArgs_0: {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[], resultFuncArgs_1: Record<string, boolean | null>, resultFuncArgs_2: any) => PrepareNextStepResult | null) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => PrepareNextStepResult | null;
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
                    turn: GamePlayer;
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
    }, index: number) => {
        turn: GamePlayer;
        sign: boolean | undefined;
        f: Formula;
    }[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]) => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[];
        memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]) => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => {
            turn: GamePlayer;
            sign: boolean | undefined;
            f: Formula;
        }[];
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
                        turn: GamePlayer;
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
        }, index: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ParsedFormulaWithValue;
            dependencies: [(state: RootState, index: number) => {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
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
                            turn: GamePlayer;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                                turn: GamePlayer;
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
                                turn: GamePlayer;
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
            }, (_state: RootState, index: number) => number];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            memoize: typeof import('reselect').weakMapMemoize;
            argsMemoize: typeof import('reselect').weakMapMemoize;
        }, (state: RootState, index: number) => {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[]];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }, (state: RootState) => Record<string, boolean | null>, ((state: {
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
                    turn: GamePlayer;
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
    }, index: number) => any) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: any) => any;
        memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: any) => any) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => any;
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
                        turn: GamePlayer;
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
        }, index: number) => ParsedFormulaWithValue) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            }, resultFuncArgs_1: {
                language: null;
                factories: null;
                error: SyntaxError | null;
            } | {
                language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                error: null;
            }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ParsedFormulaWithValue;
            dependencies: [(state: RootState, index: number) => {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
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
                            turn: GamePlayer;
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
                factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                                turn: GamePlayer;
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
                                turn: GamePlayer;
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
            }, (_state: RootState, index: number) => number];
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
                        turn: GamePlayer;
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
        }, index: number) => unknown) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: Record<string, boolean | null>) => unknown;
            memoizedResultFunc: ((resultFuncArgs_0: ParsedFormulaWithValue, resultFuncArgs_1: Record<string, boolean | null>) => unknown) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => unknown;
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
                            turn: GamePlayer;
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
            }, index: number) => ParsedFormulaWithValue) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: GamePlayer;
                        selectedSubformulaIndex: number;
                    }[];
                }, resultFuncArgs_1: {
                    language: null;
                    factories: null;
                    error: SyntaxError | null;
                } | {
                    language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                    error: null;
                }, resultFuncArgs_2: number) => ParsedFormulaWithValue;
                memoizedResultFunc: ((resultFuncArgs_0: {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: GamePlayer;
                        selectedSubformulaIndex: number;
                    }[];
                }, resultFuncArgs_1: {
                    language: null;
                    factories: null;
                    error: SyntaxError | null;
                } | {
                    language: import('@fmfi-uk-1-ain-412/js-fol-parser').Language;
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
                    error: null;
                }, resultFuncArgs_2: number) => ParsedFormulaWithValue) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ParsedFormulaWithValue;
                dependencies: [(state: RootState, index: number) => {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: GamePlayer;
                        selectedSubformulaIndex: number;
                    }[];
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
                                turn: GamePlayer;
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
                    factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                        factories: import('@fmfi-uk-1-ain-412/js-fol-parser').FormulaFactories<import('../lib/Formula').Constant, Formula>;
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
                                    turn: GamePlayer;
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
                                    turn: GamePlayer;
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
                }, (_state: RootState, index: number) => number];
                recomputations: () => number;
                resetRecomputations: () => void;
                dependencyRecomputations: () => number;
                resetDependencyRecomputations: () => void;
            } & {
                memoize: typeof import('reselect').weakMapMemoize;
                argsMemoize: typeof import('reselect').weakMapMemoize;
            }, (state: RootState) => Record<string, boolean | null>];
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const validateAndTruncate: (formulaIndex: number) => (dispatch: any, getState: () => RootState) => void;
export declare const selectAllParsedFormulas: ((state: {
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
                turn: GamePlayer;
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
}) => ParsedFormulaWithValue[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
    }) => ParsedFormulaWithValue[];
    memoizedResultFunc: ((resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
    }) => ParsedFormulaWithValue[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => ParsedFormulaWithValue[];
    dependencies: [(state: RootState) => {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], (state: RootState) => {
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
                    turn: GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectValidParsedFormulas: ((state: {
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
                turn: GamePlayer;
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
    index: number;
    parsed: ParsedFormulaWithValue;
}[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
        index: number;
        parsed: ParsedFormulaWithValue;
    }[];
    memoizedResultFunc: ((resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
        index: number;
        parsed: ParsedFormulaWithValue;
    }[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        index: number;
        parsed: ParsedFormulaWithValue;
    }[];
    dependencies: [(state: RootState) => {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], (state: RootState) => {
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
                    turn: GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectValidFormulas: ((state: {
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
                turn: GamePlayer;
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
    index: number;
    formula: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    };
    parsed: ParsedFormulaWithValue;
}[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
        index: number;
        formula: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        };
        parsed: ParsedFormulaWithValue;
    }[];
    memoizedResultFunc: ((resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], resultFuncArgs_1: {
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
                    turn: GamePlayer;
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
        index: number;
        formula: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        };
        parsed: ParsedFormulaWithValue;
    }[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        index: number;
        formula: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        };
        parsed: ParsedFormulaWithValue;
    }[];
    dependencies: [(state: RootState) => {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], (state: RootState) => {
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
                    turn: GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectAreAllAtomsValuated: ((state: {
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
                turn: GamePlayer;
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
}) => boolean) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string[], resultFuncArgs_1: Record<string, boolean | null>) => boolean;
    memoizedResultFunc: ((resultFuncArgs_0: string[], resultFuncArgs_1: Record<string, boolean | null>) => boolean) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => boolean;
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
                    turn: GamePlayer;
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
    }) => string[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: number, resultFuncArgs_1: {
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
                        turn: GamePlayer;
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
        }) => string[];
        memoizedResultFunc: ((resultFuncArgs_0: number, resultFuncArgs_1: {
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
                        turn: GamePlayer;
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
        }) => string[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => string[];
        dependencies: [(state: RootState) => number, (state: RootState) => {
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
                        turn: GamePlayer;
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
        }];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import('reselect').weakMapMemoize;
        argsMemoize: typeof import('reselect').weakMapMemoize;
    }, (state: RootState) => Record<string, boolean | null>];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectAreAllFormulasVerified: ((state: {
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
                turn: GamePlayer;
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
}) => boolean) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], resultFuncArgs_1: {
        index: number;
        formula: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        };
        parsed: ParsedFormulaWithValue;
    }[]) => boolean;
    memoizedResultFunc: ((resultFuncArgs_0: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], resultFuncArgs_1: {
        index: number;
        formula: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        };
        parsed: ParsedFormulaWithValue;
    }[]) => boolean) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => boolean;
    dependencies: [(state: RootState) => {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[], ((state: {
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
                    turn: GamePlayer;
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
        index: number;
        formula: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        };
        parsed: ParsedFormulaWithValue;
    }[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }[], resultFuncArgs_1: {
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
                        turn: GamePlayer;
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
            index: number;
            formula: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            };
            parsed: ParsedFormulaWithValue;
        }[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }[], resultFuncArgs_1: {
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
                        turn: GamePlayer;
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
            index: number;
            formula: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            };
            parsed: ParsedFormulaWithValue;
        }[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => {
            index: number;
            formula: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: GamePlayer;
                    selectedSubformulaIndex: number;
                }[];
            };
            parsed: ParsedFormulaWithValue;
        }[];
        dependencies: [(state: RootState) => {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: GamePlayer;
                selectedSubformulaIndex: number;
            }[];
        }[], (state: RootState) => {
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
                        turn: GamePlayer;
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
        }];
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
    formulas: {
        name: string;
        value: string;
        truthValue: string;
        game: {
            turn: GamePlayer;
            selectedSubformulaIndex: number;
        }[];
    }[];
}>;
export default _default;
