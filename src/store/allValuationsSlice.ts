import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';
import { selectValidParsedFormulas, selectAtomsFiltered } from './formulasSlice';
import { generateAllValuations, evaluateFormula } from '../lib/Valuations';
import { ParsedFormulaWithValue } from './formulasSlice';
import { selectValuation } from './valuationSlice';
import { z } from 'zod';

export const selectedTruthValueSchema = z.enum(['true', 'false', 'none']);

export const inputTableCellSchema = z.object({
  value: selectedTruthValueSchema,
  displayCorrectness: z.boolean().default(false),
});

export const inputValuationTableSchema = z.record(
  z.string(),  // rowIndex
  z.record(
    z.string(),  // formulaIndex
    inputTableCellSchema
  )
);

export const checkedRowsSchema = z.array(
  z.number()  // rowIndex
);

export const checkedColumnsSchema = z.array(
  z.number() // actual formulaId
);

export const allValuationsSliceSchema = z.object({
  inputTable: inputValuationTableSchema,
  isTableChecked: z.boolean(),
  checkedRows: checkedRowsSchema,
  currentExploredRow: z.number().nullable(),
  checkedColumns: checkedColumnsSchema,
  displayFormulas: z.boolean(),
});

export type SelectedTruthValue = z.infer<typeof selectedTruthValueSchema>;
export type InputTableCell = z.infer<typeof inputTableCellSchema>;
export type InputValuationTable = z.infer<typeof inputValuationTableSchema>;
export type AllValuationsState = z.infer<typeof allValuationsSliceSchema>;

const initialState: AllValuationsState = {
  inputTable: {},
  isTableChecked: false,
  checkedRows: [],
  currentExploredRow: null,
  checkedColumns: [],
  displayFormulas: false,
};

const allValuationsSlice = createSlice({
  name: 'allValuations',
  initialState,
  reducers: {
    initializeTable: (state, action: PayloadAction<{ rowCount: number; actualFormulaIds: number[] }>) => {
      const { rowCount, actualFormulaIds } = action.payload;
      
      if (rowCount === 0 || actualFormulaIds.length === 0) {
        state.inputTable = {};
        state.isTableChecked = false;
        state.checkedRows = [];
        state.currentExploredRow = null;
        state.checkedColumns = [];
        return;
      }
      
      const currentRowCount = Object.keys(state.inputTable).length;
      const currentFormulaIds = state.inputTable[0] 
        ? Object.keys(state.inputTable[0]).map(Number).sort()
        : [];
      const newFormulaIds = [...actualFormulaIds].sort();
      
      if (rowCount === currentRowCount && 
          currentFormulaIds.length === newFormulaIds.length &&
          currentFormulaIds.every((id, idx) => id === newFormulaIds[idx])) {
        return;
      }
      
      const newTable: InputValuationTable = {};
      for (let row = 0; row < rowCount; row++) {
        newTable[row] = {};
        const existingRow = state.inputTable[row] || {};
        for (const formulaId of actualFormulaIds) {
          if (existingRow[formulaId]) {
            newTable[row][formulaId] = {
              value: existingRow[formulaId].value,
              displayCorrectness: existingRow[formulaId].displayCorrectness || false,
            }
          } else {
            newTable[row][formulaId] = {
              value: 'none',
              displayCorrectness: false,
            }
          }
        }
      }
      
      state.inputTable = newTable;
      state.isTableChecked = false;
      state.checkedRows = [];
      state.currentExploredRow = null;
      state.checkedColumns = [];
    },

    updateCell: (state, action: PayloadAction<{ rowIndex: number; formulaIndex: number; value: SelectedTruthValue }>) => {
      const { rowIndex, formulaIndex, value } = action.payload;
      if (!state.inputTable[rowIndex]) {
        state.inputTable[rowIndex] = {};
      }

      state.inputTable[rowIndex][formulaIndex].value = value;
      state.inputTable[rowIndex][formulaIndex].displayCorrectness = false;

      state.isTableChecked = false;
      const indexRow = state.checkedRows.indexOf(rowIndex);
      if (indexRow !== -1) state.checkedRows.splice(indexRow, 1);
      const indexColumn = state.checkedColumns.indexOf(formulaIndex);
      if (indexColumn !== -1) state.checkedColumns.splice(indexColumn, 1);

      state.currentExploredRow = null;
    },
    
    setTableChecked: (state, action: PayloadAction<boolean>) => {
      state.isTableChecked = action.payload;
      const isChecked = state.isTableChecked;

      if (!isChecked) return;

      const allRows = Object.keys(state.inputTable).map(Number);
      allRows.forEach(row => {
        if (!state.checkedRows.includes(row)) {
          state.checkedRows.push(row);
        }
      });
    
      const firstRow = state.inputTable[allRows[0]];
      const allColumns = firstRow ? Object.keys(firstRow).map(Number) : [];
      allColumns.forEach(col => {
        if (!state.checkedColumns.includes(col)) {
          state.checkedColumns.push(col);
        }
      });
      
      for (const rowKey in state.inputTable) {
        const row = parseInt(rowKey);
        for (const columnKey in state.inputTable[row]) {
          const col = parseInt(columnKey);
          if (state.inputTable[row][col]) {
            state.inputTable[row][col].displayCorrectness = true;
          }
        }
      }
      state.currentExploredRow = null;
    },

    setRowChecked: (state, action: PayloadAction<{ rowIndex: number}>) => {
      const { rowIndex } = action.payload;
      if (!state.checkedRows.includes(rowIndex)) {
        state.checkedRows.push(rowIndex);
      }

      if (state.inputTable[rowIndex]) {
        for (const columnKey in state.inputTable[rowIndex]) {
          const col = parseInt(columnKey);
          if (state.inputTable[rowIndex][col]) {
            state.inputTable[rowIndex][col].displayCorrectness = true;
          }
        }
      }

      const inputTableLength = Object.keys(state.inputTable).length;
      state.isTableChecked = inputTableLength > 0 && state.checkedRows.length === inputTableLength

      state.currentExploredRow = null;
    },

    setColumnChecked: (state, action: PayloadAction<{ formulaId: number}>) => {
      const { formulaId } = action.payload;

      if (!state.checkedColumns.includes(formulaId)) {
        state.checkedColumns.push(formulaId);
      }

      for (const rowKey in state.inputTable) {
        const row = parseInt(rowKey);
        if (state.inputTable[row]?.[formulaId]) {
          state.inputTable[row][formulaId].displayCorrectness = true;
        }
      }

      state.currentExploredRow = null;
    },

    setCellDisplayCorrectnessFlag: (state, action: PayloadAction<{ rowIndex: number; formulaIndex: number; flag: boolean }>) => {
      const { rowIndex, formulaIndex, flag } = action.payload;

      if (state.inputTable[rowIndex]?.[formulaIndex]) {
        state.inputTable[rowIndex][formulaIndex].displayCorrectness = flag;
      }
    },
    
    resetAll: (state) => {
      state.inputTable = {};
      state.isTableChecked = false;
      state.checkedRows = [];
      state.currentExploredRow = null;
      state.checkedColumns = [];
    },

    setCurrentExploredRow: (state, action: PayloadAction<number>) => {
      state.currentExploredRow = action.payload;
    },

    clearCurrentExploredRow: (state) => {
      state.currentExploredRow = null;
    },

    setDisplayFormulas: (state, action: PayloadAction<boolean>) => {
      state.displayFormulas = action.payload;
    }
  },
});

export const { 
  initializeTable,
  updateCell, 
  setTableChecked, 
  setRowChecked,
  setColumnChecked,
  setCellDisplayCorrectnessFlag,
  resetAll,
  setCurrentExploredRow,
  clearCurrentExploredRow,
  setDisplayFormulas,
} = allValuationsSlice.actions;

export const selectInputTable = (state: RootState) => state.allValuations.inputTable;
export const selectIsTableChecked = (state: RootState) => state.allValuations.isTableChecked;
export const selectCheckedRows = (state: RootState) => state.allValuations.checkedRows;
export const selectCurrentExploredRow = (state: RootState) => state.allValuations.currentExploredRow;
export const selectCheckedColumns = (state: RootState) => state.allValuations.checkedColumns;
export const selectDisplayFormulas = (state: RootState) => state.allValuations.displayFormulas;

export const selectValuations = createSelector(
  [selectAtomsFiltered],
  (atoms: string[]) => {return generateAllValuations(atoms);});

export const selectValidFormulaIndices = createSelector(
  [selectValidParsedFormulas],
  (parsedFormulas) => parsedFormulas.map((item: { index: number; parsed: ParsedFormulaWithValue }) => item.index)
);

export const selectValidParsedFormulaObjects = createSelector(
  [selectValidParsedFormulas],
  (parsedFormulas) => parsedFormulas.map((item: { index: number; parsed: ParsedFormulaWithValue }) => item.parsed)
);

export const selectCorrectValues = createSelector(
  [selectValuations, selectValidParsedFormulaObjects],
  (valuations: Record<string, boolean>[], parsedObjects: ParsedFormulaWithValue[]) => {
    return valuations.map(valuation =>
      parsedObjects.map((parsed: ParsedFormulaWithValue) => {
        const formula = parsed?.parsedFormula;
        if (!formula || parsed?.error) return false;
        const result = evaluateFormula(formula, valuation);
        return typeof result === 'boolean' ? result : false;
      })
    );
  }
);

export const selectUserSelectionsArray = createSelector(
  [selectValuations, selectInputTable, selectValidFormulaIndices],
  (valuations: Record<string, boolean>[], inputTable: InputValuationTable, validIndices: number[]) => {
    return valuations.map((_, row) =>
      validIndices.map(col => inputTable[row]?.[col]?.value || 'none')
    );
  }
);

export const selectTableCellsCorrectness = createSelector(
  [selectUserSelectionsArray, selectCorrectValues],
  (userSelections: SelectedTruthValue[][], correctValues: boolean[][]) => {
    return userSelections.map((row, rowIndex) =>
      row.map((selection, colIndex) => {
        if (selection === 'none') return null;
        
        const correct = correctValues[rowIndex]?.[colIndex];
        if (correct === undefined) return null;
        
        return (selection === 'true' && correct) || (selection === 'false' && !correct);
      })
    );
  }
);

export const selectRowValidity = createSelector(
  [selectTableCellsCorrectness, selectValidFormulaIndices, selectUserSelectionsArray],
  (cellCorrectness: (boolean | null)[][], validIndices: number[], userSelections: SelectedTruthValue[][]) => {
    if (validIndices.length === 0 || cellCorrectness.length === 0) {
      return cellCorrectness.map(() => true);
    }
    
    return cellCorrectness.map((row, rowIndex) => {
      const selections = userSelections[rowIndex] || [];
      const firstFalseIndex = selections.indexOf('false');
  
      if (firstFalseIndex === -1) {
        return row.every(cell => cell === null || cell === true);
      }
      
      for (let i = 0; i < firstFalseIndex; i++) {
        if (row[i] === false) {
          return false;
        }
      }

      if (row[firstFalseIndex] === false) {
        return false;
      }
      
      for (let i = firstFalseIndex + 1; i < row.length; i++) {
        if (row[i] === false) {
          return false;
        }
      }
      
      return true;
    });
  }
);

export const selectRowValidatable = createSelector(
  [selectInputTable, selectValidFormulaIndices],
  (inputTable, validIndices) => {
    const allRows = Object.keys(inputTable).map(Number);
    if (allRows.length === 0) return [];
    
    const maxRow = Math.max(...allRows);
    const result: boolean[] = [];
    
    for (let rowIndex = 0; rowIndex <= maxRow; rowIndex++) {
      const selections = validIndices.map(col => 
        inputTable[rowIndex]?.[col]?.value || 'none'
      );
      
      const firstFalseIndex = selections.indexOf('false');
      
      if (firstFalseIndex === -1) {
        result.push(selections.every(val => val !== 'none'));
      } else {
        let validatable = true;
        for (let i = 0; i < firstFalseIndex; i++) {
          if (selections[i] === 'none') {
            validatable = false;
            break;
          }
        }
        result.push(validatable);
      }
    }
    
    return result;
  }
);

export const selectColumnValidity = createSelector(
  [selectTableCellsCorrectness, selectValidFormulaIndices],
  (cellCorrectness: (boolean | null)[][], validIndices: number[]) => {
    if (validIndices.length === 0 || cellCorrectness.length === 0) {
      return {};
    }
    
    const columnValidity: { [formulaId: number]: boolean } = {};

    validIndices.forEach((formulaId, colIndex) => {
      const allCorrect = cellCorrectness.every(row => {
        const cell = row[colIndex];
        return cell === true;
      });
      columnValidity[formulaId] = allCorrect;
    });
    
    return columnValidity;
  }
);

export const selectRowsToExplore = createSelector( // toto asi skipp selectRowValidity staci
  [selectRowValidity, selectIsTableChecked, selectCheckedRows],
  (rowValidity: boolean[], isTableChecked: boolean, checkedRows: number[]) => {
    if (isTableChecked) {
      return rowValidity
        .map((isValid, index) => isValid ? null : index)
        .filter((index): index is number => index !== null);
    }
    
    return checkedRows.filter(rowIndex => !rowValidity[rowIndex]);
  }
);

export const selectFormulaCount = createSelector(
  [selectValidFormulaIndices],
  (validIndices: number[]) => validIndices.length
);

export const selectMatchingRow = createSelector(
  [selectValuations, selectValuation],
  (valuations, currentValuation) => {
    if (Object.keys(currentValuation).length === 0) return null;
    
    for (let i = 0; i < valuations.length; i++) {
      const valuation = valuations[i];
      let matches = true;
      
      for (const atom of Object.keys(currentValuation)) {
        if (valuation[atom] !== currentValuation[atom]) {
          matches = false;
          break;
        }
      }
      if (matches) return i;
    }
    return null;
  }
);




// allValuationsSlice.ts

export const selectColumnsCheckEnabled = createSelector(
  [selectInputTable, selectValuations, selectValidFormulaIndices],
  (inputTable, valuations, validIndices) => {
    const result: Record<number, boolean> = {};
    
    // Get all row indices
    const allRows = valuations.map((_, index) => index);
    
    // Check each column
    validIndices.forEach(formulaIndex => {
      // Check if EVERY row has a value for this column (not 'none')
      const allFilled = allRows.every(rowIndex => {
        const cell = inputTable[rowIndex]?.[formulaIndex];
        return cell?.value && cell.value !== 'none';
      });
      
      result[formulaIndex] = allFilled;
    });
    
    return result;
  }
);


export default allValuationsSlice.reducer;