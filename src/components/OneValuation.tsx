import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import Valuation from './Valuation';
import FormulaEvals from './FormulaEvals';
import { Button, Row, Col } from 'react-bootstrap';
import { selectAreAllAtomsValuated } from '../store/formulasSlice';
import { 
  selectValidFormulaIndices,
  updateCell,
  selectCurrentExploredRow,
  SelectedTruthValue,
  setRowChecked,
  setCurrentExploredRow,
  selectMatchingRow
} from '../store/allValuationsSlice';
import { setActiveTab, TabType } from '../store/tabsSlice';

export interface OneValuationProps {
  viewOnlyMode?: boolean;
}

export const OneValuation: React.FC<OneValuationProps> = ({ viewOnlyMode = false}) => {
  const dispatch = useDispatch();
  
  const allAtomsHaveValue = useSelector(selectAreAllAtomsValuated);
  const formulas = useSelector((state: RootState) => state.formulas.formulas);
  const validFormulaIndices = useSelector(selectValidFormulaIndices);
  const currentExploredRow = useSelector(selectCurrentExploredRow);
  const matchingRow = useSelector(selectMatchingRow);
  
  const allFormulasHaveTruthValue = validFormulaIndices.every((index) => {
    return formulas[index].truthValue !== '0/1';
  });
  
  const isCopyEnabled = allAtomsHaveValue && allFormulasHaveTruthValue;
  
  const handleCopyToAllValuations = () => {
    const targetRow = matchingRow ?? currentExploredRow;
    if (targetRow === null) {
      console.warn('No matching valuation found in All Valuations.');
      return;
    }
        
    const formulaTruthValues = validFormulaIndices.map((index) => {
      const truthValue = formulas[index].truthValue;
      if (truthValue === '1') return 'true';
      if (truthValue === '0') return 'false';
      return 'none';
    });
    
    validFormulaIndices.forEach((originalIndex, colIndex) => {
      const value = formulaTruthValues[colIndex] as SelectedTruthValue;
      dispatch(updateCell({
        rowIndex: targetRow!,
        formulaIndex: originalIndex,
        value: value,
      }));
    });

    dispatch(setRowChecked({rowIndex: targetRow}));
    dispatch(setCurrentExploredRow(targetRow));
    dispatch(setActiveTab(TabType.allVal));
  };
  
  return (
    <div>
      <Row>
        <Col lg={6} className="mb-3">
            <Valuation viewOnlyMode={viewOnlyMode}/>
        </Col>
        <Col lg={6} className="mb-3">
          <FormulaEvals viewOnlyMode={viewOnlyMode}/>
        </Col>
      </Row>
      <Row>
        <Col className="d-flex justify-content-end">
        {!viewOnlyMode && (
          <Button 
            variant="primary" 
            onClick={handleCopyToAllValuations}
            disabled={!isCopyEnabled}
          >
            Copy to All Valuations
          </Button>
        )}
        </Col>
      </Row>
    </div>
  );
};