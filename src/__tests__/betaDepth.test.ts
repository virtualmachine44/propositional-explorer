import { Conjunction, Disjunction, Implication, PredicateAtom, Negation, Equivalence } from '../lib/Formula';
import { Constant } from '../lib/Formula';

describe('Formula.betaDepth - Complex Formulas', () => {
  test('Formula with deeply nested beta subformulas', () => {
    const formula = new Implication(
      new Conjunction([
        new PredicateAtom('P', [new Constant('a')]),
        new PredicateAtom('Q', [new Constant('b')]),
      ]),
      new Implication(
        new Disjunction([
          new PredicateAtom('R', [new Constant('c')]),
          new PredicateAtom('S', [new Constant('d')]),
        ]),
        new PredicateAtom('T', [new Constant('e')])
      )
    );

    const result = formula.betaDepth(true);
    console.log(`Depths: [1, 1], Result: ${result}`); 
    expect(result).toBe(2);
  });

  test('Formula with equivalence and nested implications', () => {
    const formula = new Equivalence(
      new Implication(
        new PredicateAtom('P', [new Constant('a')]),
        new PredicateAtom('Q', [new Constant('b')])
      ),
      new Implication(
        new PredicateAtom('R', [new Constant('c')]),
        new Disjunction([
          new PredicateAtom('S', [new Constant('d')]),
          new PredicateAtom('T', [new Constant('e')]),
        ])
      )
    );

    const result = formula.betaDepth(true);
    console.log(`Result: ${result}`); 
    expect(result).toBe(1);
  });

  test('Formula with negation and conjunction', () => {
    const formula = new Negation(
      new Conjunction([
        new PredicateAtom('P', [new Constant('a')]),
        new Implication(
          new PredicateAtom('Q', [new Constant('b')]),
          new PredicateAtom('R', [new Constant('c')])
        ),
      ])
    );

    const result = formula.betaDepth(true);
    console.log(`Result: ${result}`); 
    expect(result).toBe(0);
  });

  test('Formula with multiple equivalences', () => {
    const formula = new Equivalence(
      new Equivalence(
        new PredicateAtom('P', [new Constant('a')]),
        new PredicateAtom('Q', [new Constant('b')])
      ),
      new Equivalence(
        new PredicateAtom('R', [new Constant('c')]),
        new PredicateAtom('S', [new Constant('d')])
      )
    );

    const result = formula.betaDepth(true);
    console.log(`Result: ${result}`);
    expect(result).toBe(2);
  });
});