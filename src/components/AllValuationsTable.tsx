import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Table, Button } from 'react-bootstrap';
import { RootState, AppDispatch } from '../store/store';
import { selectAtomsFiltered, truncateGameAt, setFormulaTruthValue, selectValidFormulas } from '../store/formulasSlice';
import { 
  updateCell, 
  setTableChecked, 
  setRowChecked,
  SelectedTruthValue,
  selectInputTable,
  selectIsTableChecked,
  selectCheckedRows,
  selectCheckedColumns,
  selectValuations,
  selectTableCellsCorrectness,
  selectRowValidity,
  selectColumnValidity,
  selectValidFormulaIndices,
  selectCurrentExploredRow,
  selectRowValidatable,
  selectColumnsCheckEnabled
} from '../store/allValuationsSlice';
import { setActiveTab, TabType } from '../store/tabsSlice';
import ThreeStateButton from './ThreeStateButton';
import { InlineMath } from 'react-katex';
import { setCurrentExploredRow } from '../store/allValuationsSlice';
import { updateValuation } from '../store/valuationSlice';
import { setColumnChecked } from '../store/allValuationsSlice';
import { CheckLg, ExclamationCircle } from 'react-bootstrap-icons';

interface AllValuationsTableProps {
  viewOnlyMode?: boolean;
  displayFormulas?: boolean;
}

const AllValuationsTable: React.FC<AllValuationsTableProps> = ({viewOnlyMode = false, displayFormulas = false}) => {
  const dispatch = useDispatch<AppDispatch>();
  const validFormulas = useSelector(selectValidFormulas);
  
  const formulas = useSelector((state: RootState) => state.formulas.formulas);
  
  const atoms = useSelector(selectAtomsFiltered);
  const memoizedAtoms = useMemo(() => atoms, [atoms]);
  
  const inputTable = useSelector(selectInputTable);
  const isTableChecked = useSelector(selectIsTableChecked);
  const checkedRows = useSelector(selectCheckedRows);
  const checkedColumns = useSelector(selectCheckedColumns);
  const validFormulaIndices = useSelector(selectValidFormulaIndices);
  
  const valuations = useSelector(selectValuations);
  const tableCellsCorrectness = useSelector(selectTableCellsCorrectness);
  const rowValidity = useSelector(selectRowValidity);
  const columnValidity = useSelector(selectColumnValidity);
  const currentExploredRow = useSelector(selectCurrentExploredRow);
  const rowValidatable = useSelector(selectRowValidatable);

  const columnsCheckEnabled = useSelector(selectColumnsCheckEnabled);

  const displayFormulasStyle = displayFormulas ? {
  display: 'flex',
  flexDirection: 'column' as const,
  alignItems: 'center',
  gap: '4px'
  } : {};

  const handleCellClick = (row: number, col: number) => {
    const current = inputTable[row]?.[col]?.value || 'none';
    const next: SelectedTruthValue = 
      current === 'none' ? 'true' : 
      current === 'true' ? 'false' : 
      'none';
    
    dispatch(updateCell({ 
      rowIndex: row, 
      formulaIndex: col, 
      value: next 
    }));
  };

  const handleCheckAll = () => {
    dispatch(setTableChecked(true));
    console.log('Check All - Table checked');
  };

  const handleCheckRow = (rowIndex: number) => {
    dispatch(setRowChecked({rowIndex}));
    console.log(`Check Row ${rowIndex} - Row checked`);
  };

  const handleCheckColumn = (formulaId: number) => {
    dispatch(setColumnChecked({formulaId}));
    console.log(`Check Column ${formulaId} - Column checked`);
  };

  const handleExplore = (row: number) => {
    dispatch(setCurrentExploredRow(row));
    const valuation = valuations[row];
    
    Object.entries(valuation).forEach(([predicate, value]) => {
      dispatch(updateValuation({ atom: predicate, value }));
    });
    
    validFormulaIndices.forEach((originalIndex) => {
      const selectedValue = inputTable[row]?.[originalIndex].value || '0/1';
      
      let formulaTruthValue: string;
      if (selectedValue === 'true') {
        formulaTruthValue = '1';
      } else if (selectedValue === 'false') {
        formulaTruthValue = '0';
      } else {
        formulaTruthValue = '0/1';
      }
      dispatch(setFormulaTruthValue({ index: originalIndex, value: formulaTruthValue }));
    });
    
    formulas.forEach((_, i) => dispatch(truncateGameAt({ index: i, uptoStepIndex: 0 })));
    dispatch(setActiveTab(TabType.oneVal));
  };
  
  const isCheckAllEnabled = useMemo(() => { 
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

  const columnsCheckEnabled2 = useMemo(() => { //tmp AF
    const result: Record<number, boolean> = {};
    
    if (valuations.length === 0 || validFormulaIndices.length === 0) {
      return result;
    }

    validFormulaIndices.forEach((formulaId) => {
      let isColumnValid = true;

      for (let row = 0; row < valuations.length; row++) {
        const value = inputTable[row]?.[formulaId]?.value || 'none';

        if (value === 'none') {
          isColumnValid = false;
          break;
        }
      }
      
      result[formulaId] = isColumnValid;
    });
    
    return result;
  }, [valuations.length, validFormulaIndices, inputTable]);

  const rowsCheckEnabled2 = useMemo(() => {
  const result: Record<number, boolean> = {};
  
  if (valuations.length === 0 || validFormulaIndices.length === 0) {
    return result;
  }
  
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
    
    result[row] = isRowValid;
  }
  
  return result;
}, [valuations.length, validFormulaIndices, inputTable]);

  return (
    <div className="table-responsive">
      <Table bordered hover size="sm">
        <thead>
          <tr className="align-top">
            <th>Valuation</th>
            {memoizedAtoms.map((atom, i) => (
              <th key={i} style={{ textAlign: 'center' }}>
                {atom}
              </th>
            ))}
            {validFormulas.map((validFormulaObj, i) => {
              const formulaId = validFormulaObj.index;
              const isColumnCheckEnabled2 = columnsCheckEnabled[formulaId] ?? false;
              const displayName = !!validFormulaObj.formula.name ? validFormulaObj.formula.name : `\\varphi_{${validFormulaObj.index + 1}}`;
              return (
              <th key={i} className='text-center'>
                <div style={displayFormulasStyle}>
                {displayFormulas? (
                  <InlineMath math={validFormulaObj.parsed.parsedFormula?.toTex() || ''} />
                ) : (
                  <InlineMath math={`${displayName}`} />
                )}
                  {!viewOnlyMode && (
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    onClick={() => handleCheckColumn(validFormulaObj.index)}
                    className='ms-2'
                    disabled={viewOnlyMode || !isColumnCheckEnabled2}
                  >
                    Check
                  </Button>
                  )}
                  </div>
              </th> );
            })}
            {/* <th style={{ textAlign: 'center' }}>
              <Button 
                variant="primary" 
                onClick={handleCheckAll} 
                // disabled={!isCheckAllEnabled}
                disabled={viewOnlyMode}
                style={{ minWidth: '6rem' }}
              >
                Check all
              </Button>
            </th> */}
            {!viewOnlyMode && (
            <th style={{ textAlign: 'center' }}>Explore</th>
            )}
          </tr>
        </thead>
        <tbody>
          {valuations.map((valuation, row) => {
            const isRowCorrect = rowValidity[row] ?? true;
            const isRowChecked = isTableChecked || checkedRows.includes(row);
            const isValidatable = rowValidatable[row] ?? true;
            const showExplore = isRowChecked && (!isValidatable || !isRowCorrect);
            const isExploredRow = currentExploredRow === row;

            const isRowCheckEnabled = rowsCheckEnabled2[row] ?? false;

            let rowClassName = '';
            if (isExploredRow && !viewOnlyMode) rowClassName = 'table-primary';
            else if (showExplore && !viewOnlyMode) rowClassName = 'table-warning';

            return (
              <tr key={row} className={rowClassName}>
                <td style={{ minWidth: '6.5rem'}}>
                  <span className="d-inline-block" style={{ minWidth: '1.5rem' }}>
                  <InlineMath math={`v_{${row + 1}}`} />
                  </span>
                  {!viewOnlyMode && (
                    <Button 
                      variant="outline-primary" 
                      size="sm"
                      onClick={() => handleCheckRow(row)}
                      className='ms-2'
                      disabled={viewOnlyMode || !isRowCheckEnabled}
                    >
                    Check
                  </Button>
                  )}
                </td>
                
                {memoizedAtoms.map((atom, i) => (
                  <td key={i} style={{ textAlign: 'center' }}>
                    {valuation[atom] ? 't' : 'f'}
                  </td>
                ))}
                
                {validFormulas.map((validFormula) => {
                  const cell = inputTable[row]?.[validFormula.index];
                  const value = cell?.value || 'none';
                  const isCorrect = tableCellsCorrectness[row]?.[validFormula.index] ?? null;
                  const shouldShowCorrectness = cell?.displayCorrectness || false;

                  
                  
                  return (
                    <td key={validFormula.index} style={{ minWidth: '8rem', textAlign: 'center' }}>
                      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'
                      }}>
                        <ThreeStateButton
                          valueAllVal={value}
                          valueOneVal={null}
                          onChange={() => handleCellClick(row, validFormula.index)}
                          disabled={viewOnlyMode}
                          mode={TabType.allVal}
                        />
                        <span style={{ 
                            position: 'absolute',
                            // left: `calc(50% + 70px / 2 + 4px)`,
                            left: `calc(50% + 4.2rem / 2 + 0.25rem)`,
                            display: 'flex',
                            alignItems: 'center',
                            marginLeft: '0.25rem',
                          }}
                        >
                        {shouldShowCorrectness && isCorrect === true && <CheckLg className="text-success" />}
                        {shouldShowCorrectness && isCorrect === false && <ExclamationCircle className="text-danger" />}
                        </span>
                      </div>
                    </td>
                  );
                })}
                
                {/* <td style={{ textAlign: 'center' }}>
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => handleCheckRow(row)}
                    disabled={!isValidatable}
                    style={{ minWidth: '6.5rem' }}
                  >
                    Check <InlineMath math={`v_{${row + 1}}`} />
                  </Button>
                </td> */}
                {!viewOnlyMode && (
                <td style={{ textAlign: 'center' }}>
                  <Button 
                    variant="outline-secondary"
                    onClick={() => handleExplore(row)}
                    style={{ minWidth: '7rem' }}
                    disabled={viewOnlyMode}
                  >
                    Explore <InlineMath math={`v_{${row + 1}}`} />
                  </Button>
                </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default AllValuationsTable;