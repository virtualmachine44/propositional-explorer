export type Valuation = Record<string, boolean | null>;
export declare enum SignedType {
    Alpha = "alpha",
    Beta = "beta"
}
export interface SignedFormula {
    sign: boolean;
    f: Formula;
}
export declare class Constant {
    private name;
    constructor(name: string);
    toString(): string;
    toTex(): string;
}
export declare abstract class Formula {
    private connective;
    private connectiveTex;
    protected constructor(connective: string, connectiveTex: string);
    abstract subfs(): Formula[];
    toString(): string;
    toTex(): string;
    abstract isTrue(v: Valuation): boolean;
    atoms(): Set<PredicateAtom>;
    constants(): Set<string>;
    predicates(): Set<string>;
    abstract signedType(sign: boolean): SignedType;
    abstract signedSubfs(sign: boolean): SignedFormula[];
    betaDepth(sign: boolean): Array<number>;
}
export declare class PredicateAtom extends Formula {
    private predName;
    private args;
    constructor(predName: string, args: Constant[]);
    name(): string;
    arguments(): Constant[];
    subfs(): Formula[];
    toString(): string;
    toTex(): string;
    isTrue(v: Valuation): boolean;
    atoms(): Set<PredicateAtom>;
    constants(): Set<string>;
    predicates(): Set<string>;
    signedType(_sign: boolean): SignedType;
    signedSubfs(_sign: boolean): SignedFormula[];
}
export declare class Negation extends Formula {
    private original;
    constructor(originalFormula: Formula);
    originalFormula(): Formula;
    subfs(): Formula[];
    toString(): string;
    toTex(): string;
    isTrue(v: Valuation): boolean;
    signedType(_sign: boolean): SignedType;
    signedSubfs(sign: boolean): SignedFormula[];
}
export declare class Conjunction extends Formula {
    private conjuncts;
    constructor(conjuncts: Formula[]);
    subfs(): Formula[];
    isTrue(v: Valuation): boolean;
    signedType(sign: boolean): SignedType;
    signedSubfs(sign: boolean): SignedFormula[];
}
export declare class Disjunction extends Formula {
    private disjuncts;
    constructor(disjuncts: Formula[]);
    subfs(): Formula[];
    isTrue(v: Valuation): boolean;
    signedType(sign: boolean): SignedType;
    signedSubfs(sign: boolean): SignedFormula[];
}
export declare class BinaryFormula extends Formula {
    private left;
    private right;
    private operator;
    private operatorTex;
    constructor(left: Formula, right: Formula, operator: string, operatorTex: string);
    leftSide(): Formula;
    rightSide(): Formula;
    subfs(): Formula[];
    isTrue(v: Valuation): boolean;
    signedType(_sign: boolean): SignedType;
    signedSubfs(sign: boolean): SignedFormula[];
}
export declare class Implication extends BinaryFormula {
    constructor(left: Formula, right: Formula);
    isTrue(v: Valuation): boolean;
    signedType(sign: boolean): SignedType;
    signedSubfs(sign: boolean): SignedFormula[];
}
export declare class Equivalence extends BinaryFormula {
    constructor(left: Formula, right: Formula);
    isTrue(v: Valuation): boolean;
    signedType(sign: boolean): SignedType;
    signedSubfs(sign: boolean): SignedFormula[];
}
