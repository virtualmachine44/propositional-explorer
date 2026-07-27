import { languageSliceSchema } from "../store/languageSlice";
import { valuationSliceSchema } from "../store/valuationSlice";

describe('languageSliceSchema', () => {
    it('Should validate valid data', () => {
        const validInput = {
            constants: 'a, b, c',
            predicates: 'p/1, q/2'
        };
        expect(() => languageSliceSchema.parse(validInput)).not.toThrow(); //check ci to hodilo error
        const result = languageSliceSchema.parse(validInput);
        expect(result).toEqual(validInput);
    });

    it('Should reject cause constants are number', () => {
        const invalidConstants = {
            constants: 12,
            predicates: 'p/1, q/2'
        };
        expect(() => languageSliceSchema.parse(invalidConstants)).toThrow();
    })

    it('Should reject cause predicates are missing', () => {
        const noPredicates = {
            constants: 'a, b, c'
        };
        expect(() => languageSliceSchema.parse(noPredicates)).toThrow();
    })

    it('Should reject cause of null', () => {
        const nullPredicates = {
            constants: 'a, b, c',
            predicates: null
        };
        expect(() => languageSliceSchema.parse(nullPredicates)).toThrow();
    })

    it('Should reject cause of empty obj', () => {
        const emptyObj = {};
        expect(() => languageSliceSchema.parse(emptyObj)).toThrow();
    })
})

describe('valuationSliceSchema', () => {
  it('Should validate valid valuation state', () => {
    const validInput = {
      valuation: {
        'P(a)': true,
        'Q(b)': false,
        'R(c)': null,
      },
    };
    const result = valuationSliceSchema.parse(validInput);
    expect(result).toEqual(validInput);
  });

  it('Should validate empty valuation state', () => {
    const validEmptyV = {
      valuation: {},
    };
    const result = valuationSliceSchema.parse(validEmptyV);
    expect(result).toEqual(validEmptyV);
  });

  it('Should reject cause value is string not a t/f/null', () => {
    const invalidV = {
      valuation: {
        'P(a)': 'not a boolean nor null',
      },
    };
    expect(() => valuationSliceSchema.parse(invalidV)).toThrow();
  });

  it('should reject cause value is number', () => {
    const invalidV = {
      valuation: {
        'P(a)': 123,
      },
    };
    expect(() => valuationSliceSchema.parse(invalidV)).toThrow();
  });

  it('should reject cause value is undefined', () => {
    const invalidV = {
      valuation: {
        'P(a)': undefined,
      },
    };
    expect(() => valuationSliceSchema.parse(invalidV)).toThrow();
  });

  it('Should reject missing valuation', () => {
    const missingV = {
      // valuation is missing
    };
    expect(() => valuationSliceSchema.parse(missingV)).toThrow();
  });
});