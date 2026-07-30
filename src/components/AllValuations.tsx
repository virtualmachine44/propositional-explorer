import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { selectAtomsFiltered, selectValidParsedFormulas } from '../store/formulasSlice';
import { initializeTable, resetAll } from '../store/allValuationsSlice';
import AllValuationsTable from './AllValuationsTable';

interface AllValuationsProps {
  viewOnlyMode?: boolean;
}

export const AllValuations: React.FC<AllValuationsProps> = ({ viewOnlyMode = false}) => {
  const dispatch = useDispatch();
  const atoms = useSelector(selectAtomsFiltered);
  const validFormulas = useSelector(selectValidParsedFormulas);
  const inputTable = useSelector((state: RootState) => state.allValuations.inputTable);
  
  useEffect(() => {
    const rowCount = Math.pow(2, atoms.length);
    const formulaCount = validFormulas.length;
    
    if (rowCount === 0 || formulaCount === 0) {
      if (Object.keys(inputTable).length > 0) {
        console.log('Resetting table');
        dispatch(resetAll());
      }
      return;
    }
    
    const currentRowCount = Object.keys(inputTable).length;
    const currentFormulaIds = inputTable[0] 
      ? Object.keys(inputTable[0]).map(Number).sort() 
      : [];
    const expectedFormulaIds = validFormulas.map(f => f.index).sort();

    const needsInitialization = 
      currentRowCount === 0 || 
      currentRowCount !== rowCount || 
      currentFormulaIds.length !== expectedFormulaIds.length ||
      currentFormulaIds.some((id, idx) => id !== expectedFormulaIds[idx]);
    
    if (needsInitialization) {
      const actualFormulaIds = validFormulas.map(f => f.index);
      dispatch(initializeTable({ rowCount, actualFormulaIds }));
    }    
  }, [atoms.length, validFormulas.length, inputTable, dispatch]);
  
  if (atoms.length === 0 || validFormulas.length === 0) {
    return <div className="text-muted text-center pt-3">
      <p>To display the All Valuations table, fill in the Language and the Formulas sections first.</p>
    </div>;
  }
  
  return (
    <div>
      <h2 className="h5">All Valuations table</h2>
      <AllValuationsTable viewOnlyMode={viewOnlyMode}/>
    </div>
  );
};