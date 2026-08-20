import { RootState } from './store';
import { ParsedFormulaWithValue } from './formulasSlice';
import { z } from 'zod';
export declare const selectedTruthValueSchema: z.ZodEnum<{
    true: "true";
    false: "false";
    none: "none";
}>;
export declare const inputTableCellSchema: z.ZodObject<{
    value: z.ZodEnum<{
        true: "true";
        false: "false";
        none: "none";
    }>;
    displayCorrectness: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export declare const inputValuationTableSchema: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodObject<{
    value: z.ZodEnum<{
        true: "true";
        false: "false";
        none: "none";
    }>;
    displayCorrectness: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>>>;
export declare const checkedRowsSchema: z.ZodArray<z.ZodNumber>;
export declare const checkedColumnsSchema: z.ZodArray<z.ZodNumber>;
export declare const allValuationsSliceSchema: z.ZodObject<{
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
}, z.core.$strip>;
export type SelectedTruthValue = z.infer<typeof selectedTruthValueSchema>;
export type InputTableCell = z.infer<typeof inputTableCellSchema>;
export type InputValuationTable = z.infer<typeof inputValuationTableSchema>;
export type AllValuationsState = z.infer<typeof allValuationsSliceSchema>;
export declare const initializeTable: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    rowCount: number;
    actualFormulaIds: number[];
}, "allValuations/initializeTable">, updateCell: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    rowIndex: number;
    formulaIndex: number;
    value: SelectedTruthValue;
}, "allValuations/updateCell">, setTableChecked: import('@reduxjs/toolkit').ActionCreatorWithPayload<boolean, "allValuations/setTableChecked">, setRowChecked: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    rowIndex: number;
}, "allValuations/setRowChecked">, setColumnChecked: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    formulaId: number;
}, "allValuations/setColumnChecked">, setCellDisplayCorrectnessFlag: import('@reduxjs/toolkit').ActionCreatorWithPayload<{
    rowIndex: number;
    formulaIndex: number;
    flag: boolean;
}, "allValuations/setCellDisplayCorrectnessFlag">, resetAll: import('@reduxjs/toolkit').ActionCreatorWithoutPayload<"allValuations/resetAll">, setCurrentExploredRow: import('@reduxjs/toolkit').ActionCreatorWithPayload<number, "allValuations/setCurrentExploredRow">, clearCurrentExploredRow: import('@reduxjs/toolkit').ActionCreatorWithoutPayload<"allValuations/clearCurrentExploredRow">, setDisplayFormulas: import('@reduxjs/toolkit').ActionCreatorWithPayload<boolean, "allValuations/setDisplayFormulas">;
export declare const selectInputTable: (state: RootState) => Record<string, Record<string, {
    value: "true" | "false" | "none";
    displayCorrectness: boolean;
}>>;
export declare const selectIsTableChecked: (state: RootState) => boolean;
export declare const selectCheckedRows: (state: RootState) => number[];
export declare const selectCurrentExploredRow: (state: RootState) => number | null;
export declare const selectCheckedColumns: (state: RootState) => number[];
export declare const selectDisplayFormulas: (state: RootState) => boolean;
export declare const selectValuations: ((state: {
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
}) => import('../lib/Valuations').Valuation[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
    memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => import('../lib/Valuations').Valuation[];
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
export declare const selectValidFormulaIndices: ((state: {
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
}) => number[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        index: number;
        parsed: ParsedFormulaWithValue;
    }[]) => number[];
    memoizedResultFunc: ((resultFuncArgs_0: {
        index: number;
        parsed: ParsedFormulaWithValue;
    }[]) => number[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => number[];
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
                turn: import('./formulasSlice').GamePlayer;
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
            index: number;
            parsed: ParsedFormulaWithValue;
        }[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: import('./formulasSlice').GamePlayer;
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
                turn: import('./formulasSlice').GamePlayer;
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
export declare const selectValidParsedFormulaObjects: ((state: {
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
}) => ParsedFormulaWithValue[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: {
        index: number;
        parsed: ParsedFormulaWithValue;
    }[]) => ParsedFormulaWithValue[];
    memoizedResultFunc: ((resultFuncArgs_0: {
        index: number;
        parsed: ParsedFormulaWithValue;
    }[]) => ParsedFormulaWithValue[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => ParsedFormulaWithValue[];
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
                turn: import('./formulasSlice').GamePlayer;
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
            index: number;
            parsed: ParsedFormulaWithValue;
        }[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            name: string;
            value: string;
            truthValue: string;
            game: {
                turn: import('./formulasSlice').GamePlayer;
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
                turn: import('./formulasSlice').GamePlayer;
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
export declare const selectCorrectValues: ((state: {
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
}) => boolean[][]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][];
    memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => boolean[][];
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
    }) => import('../lib/Valuations').Valuation[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
        memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => import('../lib/Valuations').Valuation[];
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
    }) => ParsedFormulaWithValue[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => ParsedFormulaWithValue[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => ParsedFormulaWithValue[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ParsedFormulaWithValue[];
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
                    turn: import('./formulasSlice').GamePlayer;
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
                index: number;
                parsed: ParsedFormulaWithValue;
            }[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: import('./formulasSlice').GamePlayer;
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
                    turn: import('./formulasSlice').GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectUserSelectionsArray: ((state: {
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
}) => ("true" | "false" | "none")[][]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][];
    memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => ("true" | "false" | "none")[][];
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
    }) => import('../lib/Valuations').Valuation[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
        memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => import('../lib/Valuations').Valuation[];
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
    }, (state: RootState) => Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, ((state: {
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
    }) => number[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => number[];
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
                    turn: import('./formulasSlice').GamePlayer;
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
                index: number;
                parsed: ParsedFormulaWithValue;
            }[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: import('./formulasSlice').GamePlayer;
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
                    turn: import('./formulasSlice').GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectTableCellsCorrectness: ((state: {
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
}) => (boolean | null)[][]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: ("true" | "false" | "none")[][], resultFuncArgs_1: boolean[][]) => (boolean | null)[][];
    memoizedResultFunc: ((resultFuncArgs_0: ("true" | "false" | "none")[][], resultFuncArgs_1: boolean[][]) => (boolean | null)[][]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => (boolean | null)[][];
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
    }) => ("true" | "false" | "none")[][]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
            value: "true" | "false" | "none";
            displayCorrectness: boolean;
        }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][];
        memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
            value: "true" | "false" | "none";
            displayCorrectness: boolean;
        }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ("true" | "false" | "none")[][];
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
        }) => import('../lib/Valuations').Valuation[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
            memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => import('../lib/Valuations').Valuation[];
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
        }, (state: RootState) => Record<string, Record<string, {
            value: "true" | "false" | "none";
            displayCorrectness: boolean;
        }>>, ((state: {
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
        }) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                index: number;
                parsed: ParsedFormulaWithValue;
            }[]) => number[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                index: number;
                parsed: ParsedFormulaWithValue;
            }[]) => number[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => number[];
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
                        turn: import('./formulasSlice').GamePlayer;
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
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: import('./formulasSlice').GamePlayer;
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
                        turn: import('./formulasSlice').GamePlayer;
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
        }];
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
    }) => boolean[][]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][];
        memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => boolean[][];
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
        }) => import('../lib/Valuations').Valuation[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
            memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => import('../lib/Valuations').Valuation[];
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
        }) => ParsedFormulaWithValue[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                index: number;
                parsed: ParsedFormulaWithValue;
            }[]) => ParsedFormulaWithValue[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                index: number;
                parsed: ParsedFormulaWithValue;
            }[]) => ParsedFormulaWithValue[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ParsedFormulaWithValue[];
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
                        turn: import('./formulasSlice').GamePlayer;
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
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: import('./formulasSlice').GamePlayer;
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
                        turn: import('./formulasSlice').GamePlayer;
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
export declare const selectRowValidity: ((state: {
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
}) => boolean[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: (boolean | null)[][], resultFuncArgs_1: number[], resultFuncArgs_2: ("true" | "false" | "none")[][]) => boolean[];
    memoizedResultFunc: ((resultFuncArgs_0: (boolean | null)[][], resultFuncArgs_1: number[], resultFuncArgs_2: ("true" | "false" | "none")[][]) => boolean[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => boolean[];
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
    }) => (boolean | null)[][]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ("true" | "false" | "none")[][], resultFuncArgs_1: boolean[][]) => (boolean | null)[][];
        memoizedResultFunc: ((resultFuncArgs_0: ("true" | "false" | "none")[][], resultFuncArgs_1: boolean[][]) => (boolean | null)[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => (boolean | null)[][];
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
        }) => ("true" | "false" | "none")[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][];
            memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ("true" | "false" | "none")[][];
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
            }) => import('../lib/Valuations').Valuation[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
                memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => import('../lib/Valuations').Valuation[];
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
            }, (state: RootState) => Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, ((state: {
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
            }) => number[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => number[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => number[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => number[];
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
                            turn: import('./formulasSlice').GamePlayer;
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
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[];
                    memoizedResultFunc: ((resultFuncArgs_0: {
                        name: string;
                        value: string;
                        truthValue: string;
                        game: {
                            turn: import('./formulasSlice').GamePlayer;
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
                            turn: import('./formulasSlice').GamePlayer;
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
            }];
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
        }) => boolean[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][];
            memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => boolean[][];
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
            }) => import('../lib/Valuations').Valuation[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
                memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => import('../lib/Valuations').Valuation[];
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
            }) => ParsedFormulaWithValue[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => ParsedFormulaWithValue[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => ParsedFormulaWithValue[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ParsedFormulaWithValue[];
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
                            turn: import('./formulasSlice').GamePlayer;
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
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[];
                    memoizedResultFunc: ((resultFuncArgs_0: {
                        name: string;
                        value: string;
                        truthValue: string;
                        game: {
                            turn: import('./formulasSlice').GamePlayer;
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
                            turn: import('./formulasSlice').GamePlayer;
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
    }) => number[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => number[];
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
                    turn: import('./formulasSlice').GamePlayer;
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
                index: number;
                parsed: ParsedFormulaWithValue;
            }[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: import('./formulasSlice').GamePlayer;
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
                    turn: import('./formulasSlice').GamePlayer;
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
    }) => ("true" | "false" | "none")[][]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
            value: "true" | "false" | "none";
            displayCorrectness: boolean;
        }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][];
        memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
            value: "true" | "false" | "none";
            displayCorrectness: boolean;
        }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ("true" | "false" | "none")[][];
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
        }) => import('../lib/Valuations').Valuation[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
            memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => import('../lib/Valuations').Valuation[];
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
        }, (state: RootState) => Record<string, Record<string, {
            value: "true" | "false" | "none";
            displayCorrectness: boolean;
        }>>, ((state: {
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
        }) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                index: number;
                parsed: ParsedFormulaWithValue;
            }[]) => number[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                index: number;
                parsed: ParsedFormulaWithValue;
            }[]) => number[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => number[];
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
                        turn: import('./formulasSlice').GamePlayer;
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
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: import('./formulasSlice').GamePlayer;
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
                        turn: import('./formulasSlice').GamePlayer;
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
export declare const selectRowValidatable: ((state: {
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
}) => boolean[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, resultFuncArgs_1: number[]) => boolean[];
    memoizedResultFunc: ((resultFuncArgs_0: Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, resultFuncArgs_1: number[]) => boolean[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => boolean[];
    dependencies: [(state: RootState) => Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, ((state: {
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
    }) => number[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => number[];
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
                    turn: import('./formulasSlice').GamePlayer;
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
                index: number;
                parsed: ParsedFormulaWithValue;
            }[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: import('./formulasSlice').GamePlayer;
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
                    turn: import('./formulasSlice').GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectColumnValidity: ((state: {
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
    [formulaId: number]: boolean;
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: (boolean | null)[][], resultFuncArgs_1: number[]) => {
        [formulaId: number]: boolean;
    };
    memoizedResultFunc: ((resultFuncArgs_0: (boolean | null)[][], resultFuncArgs_1: number[]) => {
        [formulaId: number]: boolean;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        [formulaId: number]: boolean;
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
    }) => (boolean | null)[][]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ("true" | "false" | "none")[][], resultFuncArgs_1: boolean[][]) => (boolean | null)[][];
        memoizedResultFunc: ((resultFuncArgs_0: ("true" | "false" | "none")[][], resultFuncArgs_1: boolean[][]) => (boolean | null)[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => (boolean | null)[][];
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
        }) => ("true" | "false" | "none")[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][];
            memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ("true" | "false" | "none")[][];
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
            }) => import('../lib/Valuations').Valuation[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
                memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => import('../lib/Valuations').Valuation[];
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
            }, (state: RootState) => Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, ((state: {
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
            }) => number[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => number[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => number[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => number[];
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
                            turn: import('./formulasSlice').GamePlayer;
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
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[];
                    memoizedResultFunc: ((resultFuncArgs_0: {
                        name: string;
                        value: string;
                        truthValue: string;
                        game: {
                            turn: import('./formulasSlice').GamePlayer;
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
                            turn: import('./formulasSlice').GamePlayer;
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
            }];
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
        }) => boolean[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][];
            memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => boolean[][];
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
            }) => import('../lib/Valuations').Valuation[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
                memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => import('../lib/Valuations').Valuation[];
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
            }) => ParsedFormulaWithValue[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => ParsedFormulaWithValue[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => ParsedFormulaWithValue[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ParsedFormulaWithValue[];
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
                            turn: import('./formulasSlice').GamePlayer;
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
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[];
                    memoizedResultFunc: ((resultFuncArgs_0: {
                        name: string;
                        value: string;
                        truthValue: string;
                        game: {
                            turn: import('./formulasSlice').GamePlayer;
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
                            turn: import('./formulasSlice').GamePlayer;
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
    }) => number[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => number[];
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
                    turn: import('./formulasSlice').GamePlayer;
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
                index: number;
                parsed: ParsedFormulaWithValue;
            }[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: import('./formulasSlice').GamePlayer;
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
                    turn: import('./formulasSlice').GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectRowsToExplore: ((state: {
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
}) => number[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: boolean[], resultFuncArgs_1: boolean, resultFuncArgs_2: number[]) => number[];
    memoizedResultFunc: ((resultFuncArgs_0: boolean[], resultFuncArgs_1: boolean, resultFuncArgs_2: number[]) => number[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => number[];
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
    }) => boolean[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: (boolean | null)[][], resultFuncArgs_1: number[], resultFuncArgs_2: ("true" | "false" | "none")[][]) => boolean[];
        memoizedResultFunc: ((resultFuncArgs_0: (boolean | null)[][], resultFuncArgs_1: number[], resultFuncArgs_2: ("true" | "false" | "none")[][]) => boolean[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => boolean[];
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
        }) => (boolean | null)[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: ("true" | "false" | "none")[][], resultFuncArgs_1: boolean[][]) => (boolean | null)[][];
            memoizedResultFunc: ((resultFuncArgs_0: ("true" | "false" | "none")[][], resultFuncArgs_1: boolean[][]) => (boolean | null)[][]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => (boolean | null)[][];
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
            }) => ("true" | "false" | "none")[][]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
                    value: "true" | "false" | "none";
                    displayCorrectness: boolean;
                }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][];
                memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
                    value: "true" | "false" | "none";
                    displayCorrectness: boolean;
                }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ("true" | "false" | "none")[][];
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
                }) => import('../lib/Valuations').Valuation[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
                    memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => import('../lib/Valuations').Valuation[];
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
                }, (state: RootState) => Record<string, Record<string, {
                    value: "true" | "false" | "none";
                    displayCorrectness: boolean;
                }>>, ((state: {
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
                }) => number[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: {
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[]) => number[];
                    memoizedResultFunc: ((resultFuncArgs_0: {
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[]) => number[]) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => number[];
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
                                turn: import('./formulasSlice').GamePlayer;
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
                            index: number;
                            parsed: ParsedFormulaWithValue;
                        }[];
                        memoizedResultFunc: ((resultFuncArgs_0: {
                            name: string;
                            value: string;
                            truthValue: string;
                            game: {
                                turn: import('./formulasSlice').GamePlayer;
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
                                turn: import('./formulasSlice').GamePlayer;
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
                }];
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
            }) => boolean[][]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][];
                memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: ParsedFormulaWithValue[]) => boolean[][]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => boolean[][];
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
                }) => import('../lib/Valuations').Valuation[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
                    memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => import('../lib/Valuations').Valuation[];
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
                }) => ParsedFormulaWithValue[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: {
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[]) => ParsedFormulaWithValue[];
                    memoizedResultFunc: ((resultFuncArgs_0: {
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[]) => ParsedFormulaWithValue[]) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => ParsedFormulaWithValue[];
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
                                turn: import('./formulasSlice').GamePlayer;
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
                            index: number;
                            parsed: ParsedFormulaWithValue;
                        }[];
                        memoizedResultFunc: ((resultFuncArgs_0: {
                            name: string;
                            value: string;
                            truthValue: string;
                            game: {
                                turn: import('./formulasSlice').GamePlayer;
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
                                turn: import('./formulasSlice').GamePlayer;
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
        }) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                index: number;
                parsed: ParsedFormulaWithValue;
            }[]) => number[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                index: number;
                parsed: ParsedFormulaWithValue;
            }[]) => number[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => number[];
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
                        turn: import('./formulasSlice').GamePlayer;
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
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    name: string;
                    value: string;
                    truthValue: string;
                    game: {
                        turn: import('./formulasSlice').GamePlayer;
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
                        turn: import('./formulasSlice').GamePlayer;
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
        }) => ("true" | "false" | "none")[][]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][];
            memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, resultFuncArgs_2: number[]) => ("true" | "false" | "none")[][]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ("true" | "false" | "none")[][];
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
            }) => import('../lib/Valuations').Valuation[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
                memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => import('../lib/Valuations').Valuation[];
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
            }, (state: RootState) => Record<string, Record<string, {
                value: "true" | "false" | "none";
                displayCorrectness: boolean;
            }>>, ((state: {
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
            }) => number[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => number[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    index: number;
                    parsed: ParsedFormulaWithValue;
                }[]) => number[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => number[];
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
                            turn: import('./formulasSlice').GamePlayer;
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
                        index: number;
                        parsed: ParsedFormulaWithValue;
                    }[];
                    memoizedResultFunc: ((resultFuncArgs_0: {
                        name: string;
                        value: string;
                        truthValue: string;
                        game: {
                            turn: import('./formulasSlice').GamePlayer;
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
                            turn: import('./formulasSlice').GamePlayer;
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
    }, (state: RootState) => boolean, (state: RootState) => number[]];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectFormulaCount: ((state: {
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
}) => number) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: number[]) => number;
    memoizedResultFunc: ((resultFuncArgs_0: number[]) => number) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => number;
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
    }) => number[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => number[];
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
                    turn: import('./formulasSlice').GamePlayer;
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
                index: number;
                parsed: ParsedFormulaWithValue;
            }[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: import('./formulasSlice').GamePlayer;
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
                    turn: import('./formulasSlice').GamePlayer;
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
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectMatchingRow: ((state: {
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
}) => number | null) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, boolean | null>) => number | null;
    memoizedResultFunc: ((resultFuncArgs_0: import('../lib/Valuations').Valuation[], resultFuncArgs_1: Record<string, boolean | null>) => number | null) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => number | null;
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
    }) => import('../lib/Valuations').Valuation[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
        memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => import('../lib/Valuations').Valuation[];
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
    }, (state: RootState) => Record<string, boolean | null>];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import('reselect').weakMapMemoize;
    argsMemoize: typeof import('reselect').weakMapMemoize;
};
export declare const selectColumnsCheckEnabled: ((state: {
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
}) => Record<number, boolean>) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, resultFuncArgs_1: import('../lib/Valuations').Valuation[], resultFuncArgs_2: number[]) => Record<number, boolean>;
    memoizedResultFunc: ((resultFuncArgs_0: Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, resultFuncArgs_1: import('../lib/Valuations').Valuation[], resultFuncArgs_2: number[]) => Record<number, boolean>) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => Record<number, boolean>;
    dependencies: [(state: RootState) => Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>, ((state: {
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
    }) => import('../lib/Valuations').Valuation[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[];
        memoizedResultFunc: ((resultFuncArgs_0: string[]) => import('../lib/Valuations').Valuation[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => import('../lib/Valuations').Valuation[];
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
    }) => number[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            index: number;
            parsed: ParsedFormulaWithValue;
        }[]) => number[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => number[];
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
                    turn: import('./formulasSlice').GamePlayer;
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
                index: number;
                parsed: ParsedFormulaWithValue;
            }[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                name: string;
                value: string;
                truthValue: string;
                game: {
                    turn: import('./formulasSlice').GamePlayer;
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
                    turn: import('./formulasSlice').GamePlayer;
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
    inputTable: Record<string, Record<string, {
        value: "true" | "false" | "none";
        displayCorrectness: boolean;
    }>>;
    isTableChecked: boolean;
    checkedRows: number[];
    currentExploredRow: number | null;
    checkedColumns: number[];
    displayFormulas: boolean;
}>;
export default _default;
