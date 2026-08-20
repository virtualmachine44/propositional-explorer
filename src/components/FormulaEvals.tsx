import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { selectPrepareNextStep, selectGameValidation, selectValuationCheck, selectValidFormulas } from '../store/formulasSlice';
import FormulaEval from './FormulaEval';
import { Row } from 'react-bootstrap';

interface AllValuationsProps {
  viewOnlyMode?: boolean;
}

const FormulaEvals: React.FC<AllValuationsProps> = ({ viewOnlyMode = false}) => {
  const validFormulas = useSelector(selectValidFormulas);

  if (validFormulas.length === 0) {
    return (
      <div>
        <h2 className="h5">Truth of formulas</h2>
          <div className="text-muted">
            <p>Fill in the Language and the Formulas sections to evaluate formulas.</p>
          </div>
      </div>
    )
  }

  return (
    <div >
      <h2 className="h5">Truth of formulas</h2>
      {validFormulas.map((formula, index) => {
        return <FormulaEvalWrapper key={index} index={index} truthValue={formula.formula.truthValue} viewOnlyMode={viewOnlyMode}/>;
      })}
    </div>
  );
};

interface FormulaEvalWrapperProps {
  index: number;
  truthValue: string;
  viewOnlyMode?: boolean;
}

const FormulaEvalWrapper: React.FC<FormulaEvalWrapperProps> = ({ index, truthValue, viewOnlyMode = false }) => {
  const valuationCheck = useSelector((state: RootState) => selectValuationCheck(state, index));
  const valuationResult = valuationCheck?.result;
  const prepareNextStep = useSelector((state: RootState) => selectPrepareNextStep(state, index));
  const isGameValidated = useSelector((state: RootState) => selectGameValidation(state, index));

  return (
    <Row className="align-items-top justify-content-around mt-3">
      <FormulaEval
        index={index}
        truthValue={truthValue}
        valuationResult={valuationResult}
        prepareNextStep={prepareNextStep}
        isGameValidated={isGameValidated}
        viewOnlyMode={viewOnlyMode}
      />
    </Row>
  );
};

export default FormulaEvals;