import React, { useEffect, useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { selectAtomsFiltered, selectValidParsedFormulas } from '../store/formulasSlice';
import { initializeTable, resetAll, selectDisplayFormulas, setDisplayFormulas, selectValidFormulaIndices, selectValuations, setTableChecked } from '../store/allValuationsSlice';
import AllValuationsTable from './AllValuationsTable';
import { InfoCircleFill } from 'react-bootstrap-icons';
import { Row, Col, Button } from 'react-bootstrap';

interface AllValuationsProps {
  viewOnlyMode?: boolean;
}

export const AllValuations: React.FC<AllValuationsProps> = ({ viewOnlyMode = false}) => {
  const dispatch = useDispatch();
  const atoms = useSelector(selectAtomsFiltered);
  const validFormulas = useSelector(selectValidParsedFormulas);
  const inputTable = useSelector((state: RootState) => state.allValuations.inputTable);
  // const [displayFormulas, setDisplayFormulas] = useState(false);
  const displayFormulasFlag = useSelector(selectDisplayFormulas);
  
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

  const handleDisplayFormulas = (flag: boolean) => {
    dispatch(setDisplayFormulas(flag));
  }

  const validFormulaIndices = useSelector(selectValidFormulaIndices);
  const valuations = useSelector(selectValuations);

  const isCheckAllEnabled = useMemo(() => { // teraz Check funguje unconditionally
    if (valuations.length === 0 || validFormulaIndices.length === 0) return false;
    
    for (let row = 0; row < valuations.length; row++) {
      const selections = validFormulaIndices.map(col => inputTable[row]?.[col]?.value || 'none');
      
      let foundFalse = false;
      let isRowValid = true;
      
      for (let i = 0; i < selections.length; i++) {
        const value = selections[i];
        
        if (foundFalse) {
          continue;
        }
        
        if (value === 'none') {
          isRowValid = false;
          break;
        }
        
        if (value === 'false') {
          foundFalse = true;
        }
      }
      
      if (!isRowValid) {
        return false;
      }
    }
    return true;
  }, [valuations.length, validFormulaIndices, inputTable]);

  const handleCheckAll = () => {
    dispatch(setTableChecked(true));
    console.log('Check All - Table checked');
  };
  
  if (atoms.length === 0 || validFormulas.length === 0) {
    return <div className="text-muted text-center pt-3">
      <p>Fill in the Language and the Formulas sections to display the All Valuations table.</p>
    </div>;
  }
  
  return (
    <div>
      <Row>
        <Col><h2 className="h5">All Valuations table</h2></Col>
        {!viewOnlyMode && (
        <Col className="d-flex justify-content-end">
        <div className="form-check form-switch">
          <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" checked={displayFormulasFlag}
          onChange={(e) => handleDisplayFormulas(e.target.checked)}
          />
          <label className="form-check-label text-secondary" htmlFor="switchCheckDefault">Display formulas</label>
        </div>
        </Col>
        )}
      </Row>
      
      <AllValuationsTable viewOnlyMode={viewOnlyMode} displayFormulas={displayFormulasFlag}/>
      {!viewOnlyMode && (
      <Row>
        <Col>
          <div className="d-flex align-items-center gap-3">
            <Button 
              variant="primary" 
              onClick={handleCheckAll}
              // disabled={!isCheckAllEnabled} aktivovat + -||-
              disabled={viewOnlyMode || !isCheckAllEnabled}
              style={{ minWidth: '6rem' }}
            >
              Check all
            </Button>
            
            <div className="text-muted d-flex align-items-center">
              <InfoCircleFill className="text-secondary me-1" />
              <span>Fill in at least one full row or column to check your selections.</span>
            </div>
          </div>
        </Col>
      </Row>
      )}
    </div>
  );
};