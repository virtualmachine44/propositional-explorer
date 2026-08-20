import React, { useContext, useEffect, useMemo } from "react";
import type { SymbolWithArity } from "@fmfi-uk-1-ain-412/js-fol-parser";
import { useDispatch } from "react-redux";
import { updateCValue, updatePValue } from "./store/languageSlice";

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

  getFormula: (name: string) => { type: string; formula: string } | undefined;
}

export interface CellContext extends LogicContext {
  isConstant: (symbol: string) => boolean;
  isPredicate: (symbol: string) => boolean;
  isFunction: (symbol: string) => boolean;
  isVariable: (symbol: string) => boolean;
  symbolExits: (symbol: string) => boolean;
  symbolArity: (symbol: string) => number | undefined;
}

export const LogicContext = React.createContext<CellContext | undefined>(
  undefined,
);

export function useLogicContext(): CellContext | undefined {
  return useContext(LogicContext);
}

export function useWorkbookLanguageContext() {
  const context = useLogicContext();
  const dispatch = useDispatch();
  const hasContext = !!context;

  useEffect(() => {
    if (!hasContext) return;

    const contextConstants = context.constants.join(', ');
    const contextPredicates = context.predicates
      .map(p => `${p.name}/${p.arity}`)
      .join(', ');

    dispatch(updateCValue(contextConstants));
    dispatch(updatePValue(contextPredicates));

    console.log('Synced C_L & P_L from workbook:', {
      constants: contextConstants,
      predicates: contextPredicates,
    });
  }, [context, hasContext, dispatch]);

  return { hasContext, context };
}

export function useWorkbookFormulasContext() {
  const context = useLogicContext();
  const hasContext = !!context;

  const namedFormulas = useMemo(
    () => context?.formulas || [],
    [context?.formulas]
  );

  const axioms = useMemo(
    () => context?.axioms || [],
    [context?.axioms]
  );

  return { hasContext, context, namedFormulas, axioms };
}