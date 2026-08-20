import { default as React } from 'react';
import { SymbolWithArity } from '@fmfi-uk-1-ain-412/js-fol-parser';
export interface ContextFormula {
    name: string;
    formula: string;
}
export interface LogicContext {
    constants: Array<string>;
    predicates: Array<SymbolWithArity>;
    functions: Array<SymbolWithArity>;
    formulas: Array<ContextFormula>;
    axioms: Array<ContextFormula>;
    theorems: Array<ContextFormula>;
    getFormula: (name: string) => {
        type: string;
        formula: string;
    } | undefined;
}
export interface CellContext extends LogicContext {
    isConstant: (symbol: string) => boolean;
    isPredicate: (symbol: string) => boolean;
    isFunction: (symbol: string) => boolean;
    isVariable: (symbol: string) => boolean;
    symbolExits: (symbol: string) => boolean;
    symbolArity: (symbol: string) => number | undefined;
}
export declare const LogicContext: React.Context<CellContext | undefined>;
export declare function useLogicContext(): CellContext | undefined;
export declare function useWorkbookLanguageContext(): {
    hasContext: boolean;
    context: CellContext | undefined;
};
export declare function useWorkbookFormulasContext(): {
    hasContext: boolean;
    context: CellContext | undefined;
    namedFormulas: ContextFormula[];
    axioms: ContextFormula[];
};
