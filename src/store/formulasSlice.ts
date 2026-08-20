import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { selectLanguage } from './languageSlice';
import { RootState } from './store';
import { SyntaxError, parseFormulaStrict } from '@fmfi-uk-1-ain-412/js-fol-parser';
import { Formula, SignedType, Valuation } from '../lib/Formula';
import { selectValuation } from './valuationSlice';
import { z } from 'zod';


export enum GamePlayer {
  PLAYER = 'player',
  WORLD = 'world'
}

export const gameStepSchema = z.object({
  turn: z.enum(GamePlayer),
  selectedSubformulaIndex: z.number(),
});

export const formulaStateSchema = z.object({
  name: z.string(),
  value: z.string(),
  truthValue: z.string(),
  game: z.array(gameStepSchema),
});

export const formulasSliceSchema = z.object({
  formulas: z.array(formulaStateSchema),
});

export type GameStep = z.infer<typeof gameStepSchema>;
export type FormulaState = z.infer<typeof formulaStateSchema>;
export type FormulasState = z.infer<typeof formulasSliceSchema>;

const initialState: FormulasState = {
  formulas: [
    { name: '', value: '', truthValue: "0/1", game: [] }
  ],
};

const formulasSlice = createSlice({
  name: 'formulas',
  initialState,
  reducers: {
    addFormulaField(state) {
      state.formulas.push({ name: '', value: '', truthValue: "0/1", game: [] });
    },
    addFormulaFromContext(state, action: PayloadAction<{ name: string, value: string }>) {
      const { name, value } = action.payload;
      state.formulas.push({ name: name, value: value, truthValue: "0/1", game: [] });
    },
    removeFormulaField(state, action: PayloadAction<number>) {
      state.formulas.splice(action.payload, 1);
    },
    updateFormulaValue(state, action: PayloadAction<{ index: number; value: string }>) {
      state.formulas[action.payload.index].value = action.payload.value;
    },
    updateDropdownValue(state, action: PayloadAction<{ index: number; value: string }>) {
      state.formulas[action.payload.index].truthValue = action.payload.value;
    },
    addGameStep(state, action: PayloadAction<{ index: number; step: GameStep }>) {
      state.formulas[action.payload.index].game.push(action.payload.step);
    },
    continueGameStep(state, action: PayloadAction<{ index: number; turn: GamePlayer; randomSubFIndex: number }>) {
      const formula = state.formulas[action.payload.index];

      const subFIndex = action.payload.randomSubFIndex;

      formula.game.push({
        turn: action.payload.turn,
        selectedSubformulaIndex: subFIndex,
      });
    },

    setFormulaTruthValue: (state, action: PayloadAction<{ index: number; value: string }>) => {
      const { index, value } = action.payload;
      if (state.formulas[index]) {
        state.formulas[index].truthValue = value;
      }
     },
  
    truncateGameAt(state, action: PayloadAction<{ index: number; uptoStepIndex: number }>) {
      const formula = state.formulas[action.payload.index];
      if (!formula) return;
      const upto = action.payload.uptoStepIndex;
      if (upto < 0) {
        formula.game = [];
      } else {
        formula.game = formula.game.slice(0, upto);
      }
    },

    changeGameStep: (state, action: PayloadAction<{ formulaIndex: number; stepIndex: number }>) => {
      const { formulaIndex, stepIndex } = action.payload;
      const formula = state.formulas[formulaIndex];

      console.log('changeGameStep called:', { formulaIndex, stepIndex });
      console.log('formula before:', formula);
      
      if (!formula) {
        return;
      }

      console.log('game before:', JSON.stringify(formula.game));
      if (stepIndex < 0) {
        formula.game = [];
      } else {
        formula.game.splice(stepIndex, formula.game.length - stepIndex);
      }
      console.log('game after:', JSON.stringify(formula.game));
    },
  }
});

export const {
  addFormulaField,
  removeFormulaField,
  updateFormulaValue,
  updateDropdownValue,
  addGameStep,
  continueGameStep,
  changeGameStep,
  truncateGameAt,
  addFormulaFromContext,
  setFormulaTruthValue} = formulasSlice.actions;

const selectFormula = (state: RootState, index: number) => state.formulas.formulas[index];
const selectFormulaCount = (state: RootState) => state.formulas.formulas.length;

export interface ParsedFormulaWithValue {
  parsedFormula?: Formula;
  truthValue?: boolean | null;
  error?: SyntaxError;
};

export const selectParsedFormula = createSelector(
  [selectFormula, selectLanguage, (_state: RootState, index: number) => index],
  (formula, languageState, _index): ParsedFormulaWithValue => {
    if (languageState.error) {
      return { error: languageState.error };
    }
    if (!languageState.language) {
      return { parsedFormula: undefined, truthValue: undefined, error: undefined };
    }
    if (!formula) {
      return { parsedFormula: undefined, truthValue: undefined, error: undefined };
    }
    try {
      return {
        parsedFormula: parseFormulaStrict(formula.value, languageState.language, languageState.factories),
        truthValue: formula.truthValue === "1" ? true : formula.truthValue === "0" ? false : null
      };
    } catch (error) {
      if (error instanceof SyntaxError) {
        return { error };
      }
      throw error;
    }
  }
);

export const selectAtoms = createSelector(
  [selectFormulaCount, (state: RootState) => state],
  (formulasCount, state) => {
    const uniqueAtoms = new Set<string>();
    const errors: string[] = [];

    for (let i = 0; i < formulasCount; i++) {
      const parsedFormula = selectParsedFormula(state, i);
      if (parsedFormula?.error) {
        errors.push(parsedFormula.error.message);
        continue;
      }
      const atoms = parsedFormula?.parsedFormula?.atoms();
      if (atoms) {
        Array.from(atoms).forEach((atom: any) => uniqueAtoms.add(atom.toString()));
      }
    }

    return {
      type: errors.length > 0 ? 'errors' : 'atoms',
      data: errors.length > 0 ? errors : Array.from(uniqueAtoms),
    }
  }
);

export const selectAtomsFilteredVerOne = createSelector(
  [selectAtoms], (atoms) => {
    if (atoms.type === 'errors') {
      return [];
    }
    return atoms.data;
  }
);

export const selectAtomsFiltered = createSelector(
  [selectFormulaCount, (state: RootState) => state],
  (formulasCount, state) => {
    const uniqueAtoms = new Set<string>();
    for (let i = 0; i < formulasCount; i++) {
      const parsedFormula = selectParsedFormula(state, i);
      if (parsedFormula?.error) {
        continue;
      }
      
      const atoms = parsedFormula?.parsedFormula?.atoms();
      if (atoms) {
        Array.from(atoms).forEach((atom: any) => {
          uniqueAtoms.add(atom.toString());
        });
      }
    }

    console.log('Unique atoms (strings):', Array.from(uniqueAtoms));
    return Array.from(uniqueAtoms);
  }
);



export const selectFormulaEvaluation = createSelector(
  [selectParsedFormula, selectValuation],
  (parsedFormula, valuationMap) => {
    if (!parsedFormula || !parsedFormula.parsedFormula) {
      return {};
    }

    if (!valuationMap || Object.keys(valuationMap).length === 0) {
      return { formulaIsTrue: null, error: 'Valuation not initialized' };
    }

    try {
      const formulaIsTrue = parsedFormula.parsedFormula.isTrue(valuationMap);
      return { formulaIsTrue };
    } catch (error) {
      if (error instanceof Error) {
        return { error: error.message };
      }
      return error;
    }
  }
);

export const selectValuationCheck = createSelector(
  [selectParsedFormula, selectFormulaEvaluation],
  (parsedFormula, evaluationResult) => {
    if (!parsedFormula || !parsedFormula.parsedFormula) {
      return {};
    }

    if (evaluationResult.error) {
      return evaluationResult.error
    }

    const formulaTruthValue = parsedFormula.truthValue;
    const formulaIsTrue = evaluationResult.formulaIsTrue;

    if (formulaTruthValue !== null) {
      if (formulaIsTrue === formulaTruthValue) {
        return { result: "Correct" };
      } else {
        return { result: "Incorrect" };
      }
    }
    return { result: formulaIsTrue };
  }
);


export const selectLastSubsf = createSelector(
  [selectParsedFormula, (state: RootState, index: number) => state.formulas.formulas[index].game],
  (parsedFormulaWithValue, gameSteps) => {
    if (!parsedFormulaWithValue || !parsedFormulaWithValue.parsedFormula || parsedFormulaWithValue.truthValue === null) {
      return [];
    }

    let currentSubformula = {
      sign: parsedFormulaWithValue.truthValue,
      f: parsedFormulaWithValue.parsedFormula,
    };
    let currentSubformulas = currentSubformula.f.signedSubfs(currentSubformula.sign as boolean);

    for (let i = 0; i < gameSteps.length; i++) {
      const selectedIndex = gameSteps[i].selectedSubformulaIndex;

      if (
        currentSubformulas[selectedIndex]?.f.signedSubfs(
          currentSubformulas[selectedIndex].sign
        ).length > 0
      ) {
        currentSubformula = currentSubformulas[selectedIndex];
        currentSubformulas = currentSubformula.f.signedSubfs(currentSubformula.sign as boolean);
      } else {
        currentSubformula = currentSubformulas[selectedIndex];
      }
    }
    return currentSubformula;
  }
);


export const selectGameLog = createSelector(
  [selectParsedFormula, (state: RootState, index: number) => state.formulas.formulas[index].game],
  (parsedFormulaWithValue, gameSteps) => {
    if (!parsedFormulaWithValue || !parsedFormulaWithValue.parsedFormula || parsedFormulaWithValue.truthValue === null) {
      return [];
    }

    const gameBranch = [
      {
        turn: GamePlayer.PLAYER,
        sign: parsedFormulaWithValue.truthValue,
        f: parsedFormulaWithValue.parsedFormula,
      },
    ];

    let currentSubformula = {
      sign: parsedFormulaWithValue.truthValue,
      f: parsedFormulaWithValue.parsedFormula,
    };
    let currentSubformulas = currentSubformula.f.signedSubfs(currentSubformula.sign as boolean);

    for (let i = 0; i < gameSteps.length; i++) {
      const selectedIndex = gameSteps[i].selectedSubformulaIndex;

      if (
        currentSubformulas[selectedIndex]?.f.signedSubfs(
          currentSubformulas[selectedIndex].sign
        ).length > 0
      ) {
        currentSubformula = currentSubformulas[selectedIndex];
        currentSubformulas = currentSubformula.f.signedSubfs(currentSubformula.sign as boolean);
      } else {
        currentSubformula = currentSubformulas[selectedIndex];
      }

      gameBranch.push({
        turn: gameSteps[i].turn,
        sign: currentSubformula.sign,
        f: currentSubformula.f,
      });
    }

    return gameBranch;
  }
);


interface PrepareNextStepResult {
  result?: 'Win' | 'Loss';
  turn?: GamePlayer;
  subformulas?: { sign: boolean; f: Formula }[];
  subformulaIndex?: number;
  error?: string;
}


export const selectPrepareNextStep = createSelector(
  [selectGameLog, selectValuation, selectValuationCheck],
  (gameLog, valuationMap, valuationResult): PrepareNextStepResult | null => {
    if (!gameLog || gameLog.length === 0) {
      return null;
    }

    const lastSubfs = gameLog[gameLog.length - 1];

    try {
      if (lastSubfs.f.subfs().length === 0) {
        if (valuationMap && valuationResult) {
          const lastSubfsTrurhValue = lastSubfs.f.isTrue(valuationMap);
          if (valuationResult?.result === "Correct" && lastSubfsTrurhValue === lastSubfs.sign) {
            return { result: 'Win' };
          } else {
            return { result: 'Loss' };
          }
        }

        return { turn: GamePlayer.WORLD, subformulas: [] };
      }



      const lastSubfsType = lastSubfs.f.signedType(lastSubfs.sign as boolean);

      if (lastSubfsType === SignedType.Alpha) {
        const subformulas = lastSubfs.f.signedSubfs(lastSubfs.sign as boolean);
        for (let i = 0; i < subformulas.length; i++) {
          const subformula = subformulas[i];
          if (subformula.f.isTrue(valuationMap) !== subformula.sign) {
            return { turn: GamePlayer.WORLD, subformulas: [subformula], subformulaIndex: i };
          }
        }

        const betaDepths = lastSubfs.f.betaDepth(lastSubfs.sign as boolean);

        if (betaDepths.length === 2 && betaDepths[0] === betaDepths[1]) {
          return { turn: GamePlayer.WORLD, subformulas: subformulas };
        }

        const maxDepthIndex = betaDepths.indexOf(Math.max(...betaDepths));
        return { turn: GamePlayer.WORLD, subformulas: [subformulas[maxDepthIndex]], subformulaIndex: maxDepthIndex };
      }

      if (lastSubfsType === SignedType.Beta) {
        const subformulas = lastSubfs.f.signedSubfs(lastSubfs.sign as boolean);
        return { turn: GamePlayer.PLAYER, subformulas: subformulas };
      }
    } catch (error) {
      console.error("Error in selectPrepareNextStep:", error); console.error("Error in selectPrepareNextStep:", error);
      if (error instanceof Error) {
        return { error: error.message };
      }
      throw error;
    }

    return { turn: GamePlayer.WORLD, subformulas: [] };
  }
);


export const selectGameValidation = createSelector(
  [selectGameLog, selectValuation],
  (gameLog, valuationMap) => {
    if (!gameLog || gameLog.length === 0) {
      return false;
    }

    try {

      for (let i = 0; i < gameLog.length; i++) {
        const step = gameLog[i];

        if (i > 0) {
          const previousStep = gameLog[i - 1];
          const expectedTurn =
            previousStep.f.signedType(previousStep.sign as boolean) === SignedType.Alpha
              ? GamePlayer.WORLD
              : GamePlayer.PLAYER;

          if (step.turn !== expectedTurn) {
            return false;
          }
        }

        if (step.f.isTrue(valuationMap) !== step.sign) {
          return false;
        }
      }

      const lastStep = gameLog[gameLog.length - 1];
      if (lastStep.f.subfs().length === 0) {
        const isWin = lastStep.f.isTrue(valuationMap) === lastStep.sign;
        return isWin;
      }

    } catch (error) {
      console.error("Error in selectGameValidation:", error);
      return false;
    }

    return false;
  }
);


export function nextStepOptions(
  gameLogFormula: { turn: GamePlayer; sign: boolean; f: Formula },
  valuationMap: Valuation,
  valuationResult: any
): PrepareNextStepResult | null {
  if (!gameLogFormula || !gameLogFormula.f || !valuationMap || !valuationResult) {
    return null;
  }

  try {
    if (gameLogFormula.f.subfs().length === 0) {
      const gameLogFormulaTrurhValue = gameLogFormula.f.isTrue(valuationMap);
      if (valuationResult?.result === "Correct" && gameLogFormulaTrurhValue === gameLogFormula.sign) {
        return { result: 'Win' };
      } else {
        return { result: 'Loss' };
      }
    }

    const gameLogFormulaType = gameLogFormula.f.signedType(gameLogFormula.sign as boolean);

    if (gameLogFormulaType === SignedType.Alpha) {
      const subformulas = gameLogFormula.f.signedSubfs(gameLogFormula.sign as boolean);
      for (let i = 0; i < subformulas.length; i++) {
        const subformula = subformulas[i];
        if (subformula.f.isTrue(valuationMap) !== subformula.sign) {
          return { turn: GamePlayer.WORLD, subformulas: [subformula], subformulaIndex: i };
        }
      }

      const betaDepths = gameLogFormula.f.betaDepth(gameLogFormula.sign as boolean);


      if (betaDepths.length >= 2 && betaDepths[0] === betaDepths[1]) {
        return { turn: GamePlayer.WORLD, subformulas: subformulas };
      }

      const maxDepthIndex = betaDepths.indexOf(Math.max(...betaDepths));
      return { turn: GamePlayer.WORLD, subformulas: [subformulas[maxDepthIndex]], subformulaIndex: maxDepthIndex };
    }

    if (gameLogFormulaType === SignedType.Beta) {
      const subformulas = gameLogFormula.f.signedSubfs(gameLogFormula.sign as boolean);
      return { turn: GamePlayer.PLAYER, subformulas: subformulas };
    }
  } catch (error) {
    console.error("Error in nextStepOptions:", error);
    if (error instanceof Error) {
      return { error: error.message };
    }
    throw error;
  }

  return { turn: GamePlayer.WORLD, subformulas: [] };
}

export const selectPrepareNextStep2 = createSelector(
  [selectGameLog, selectValuation, selectValuationCheck],
  (gameLog, valuationMap, valuationResult): PrepareNextStepResult | null => {
    if (!gameLog || gameLog.length === 0) {
      return null;
    }

    const lastSubfs = gameLog[gameLog.length - 1];

    return nextStepOptions(lastSubfs as { turn: GamePlayer; sign: boolean; f: Formula }, valuationMap, valuationResult);
  });


function findFirstInvalidIndexInGameLog(
  gameLog: Array<{ turn: GamePlayer; sign: boolean; f: Formula }>,
  valuationMap: Valuation
): number {
  if (!gameLog || gameLog.length === 0) return -1;
  try {
    for (let i = 0; i < gameLog.length; i++) {
      const step = gameLog[i];

      if (i > 0) {
        const previousStep = gameLog[i - 1];
        const expectedTurn =
          previousStep.f.signedType(previousStep.sign as boolean) === SignedType.Alpha
            ? GamePlayer.WORLD
            : GamePlayer.PLAYER;
        if (step.turn !== expectedTurn) return i;
      }

      if (valuationMap) {
        const truth = step.f.isTrue(valuationMap);
        if (truth !== step.sign) return i;
      }
    }
  } catch (error) {
    console.error('Error validating gameLog:', error);
    return 0;
  }
  return -1;
}

export const validateAndTruncate = (formulaIndex: number) => (dispatch: any, getState: () => RootState) => {
  const state = getState();
  const gameLog = selectGameLog(state, formulaIndex) as Array<{ turn: GamePlayer; sign: boolean; f: Formula }>;
  const valuationMap = selectValuation(state);
  const firstInvalid = findFirstInvalidIndexInGameLog(gameLog, valuationMap);

  if (firstInvalid >= 0) {
    const keepUpto = firstInvalid - 1;
    dispatch(truncateGameAt({ index: formulaIndex, uptoStepIndex: keepUpto }));
  }
};

///inak
export const selectAllParsedFormulas = createSelector(
  [(state: RootState) => state.formulas.formulas, (state: RootState) => state],
  (formulas, state) => {
    return formulas.map((_, index) => selectParsedFormula(state, index)).filter((parsed) => parsed.parsedFormula !== undefined);
  }
);


export const selectValidParsedFormulas = createSelector(
  [(state: RootState) => state.formulas.formulas, (state: RootState) => state],
  (formulas, state) => {
    return formulas
      .map((_, index) => ({
        index,
        parsed: selectParsedFormula(state, index)
      }))
      .filter(({ parsed }) => {
        return parsed?.parsedFormula && !parsed?.error;
      });
  }
);
///

export const selectValidFormulas = createSelector(
  [(state: RootState) => state.formulas.formulas, (state: RootState) => state],
  (formulas, state) => {
    return formulas
      .map((_, index) => ({
        index,
        formula: formulas[index],
        parsed: selectParsedFormula(state, index),
      }))
      .filter(({ parsed }) => {
        return parsed?.parsedFormula && !parsed?.error;
      });
  }
);

export const selectAreAllAtomsValuated = createSelector(
  [selectAtomsFiltered, selectValuation],
  (atoms, valuation) => {
    if (atoms.length === 0) return false;

    const allAtomsValuated = atoms.every((atom) => {
      const value = valuation[atom.toString()];
      return value !== null && value !== undefined;
    })

    return allAtomsValuated;
  }
);

export const selectAreAllFormulasVerified = createSelector(
  [(state: RootState) => state.formulas.formulas, selectValidFormulas],
  (formulas, validFormulas) => {
    if (validFormulas.length === 0) return false;
    
    return validFormulas.every(({ index }) => {
      return formulas[index].truthValue !== '0/1';
    });
  }
);

export default formulasSlice.reducer;