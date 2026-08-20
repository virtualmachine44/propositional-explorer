import { Constant, Formula } from './Formula';
import { SymbolWithArity, Language, FormulaFactories } from '@fmfi-uk-1-ain-412/js-fol-parser';
export interface LanguageAndFactories {
    language: Language;
    factories: FormulaFactories<Constant, Formula>;
}
export declare function makeLanguageAndFactories(parsedConstants: string[], parsedPredicates: SymbolWithArity[]): LanguageAndFactories;
