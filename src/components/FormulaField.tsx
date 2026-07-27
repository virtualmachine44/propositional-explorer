import React from 'react';
import { FormulaState, selectParsedFormula, selectFormulaEvaluation, selectValuationCheck } from '../store/formulasSlice'
import { InlineMath } from 'react-katex';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { Form, Button, Row, Col, InputGroup } from 'react-bootstrap';
import { Trash3Fill } from 'react-bootstrap-icons';
import Err from './Err';

interface FormulaFieldProps {
  formula: FormulaState;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDropdownChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onRemove: () => void;
  index: number;
}

const FormulaField: React.FC<FormulaFieldProps> = ({ formula, index, onInputChange, onDropdownChange, onRemove }) => {
  const parsedFormulaWithValue = useSelector((state: RootState) => {
    const result = selectParsedFormula(state, index);
    return result;
  });

  const parsedFormulaError = parsedFormulaWithValue?.error?.message;
  const valuationCheck = useSelector((state: RootState) => selectValuationCheck(state, index));
  const valuationError = valuationCheck?.error || null;
  const formulaEvaluation = useSelector((state: RootState) => selectFormulaEvaluation(state, index));
  const formulaEvalError = (formulaEvaluation && typeof formulaEvaluation === 'object' && 'error' in formulaEvaluation) ? formulaEvaluation.error : null;    
  const formulaError = parsedFormulaWithValue?.error || null;

  return (
    <div>
      <Row className="align-items-top justify-content-arround">
      <Col>
          <Form.Group className='mb-3'>
            <InputGroup hasValidation>
              <InputGroup.Text>
                <InlineMath math={`A_{${index + 1}} =`} />
              </InputGroup.Text>
              <Form.Control
                type="text"
                value={formula.value}
                onChange={onInputChange}
                isInvalid={!!parsedFormulaError || !!valuationError}
              />
              <Button variant="outline-danger" onClick={onRemove}>
                <Trash3Fill />
              </Button>
              <Form.Control.Feedback type="invalid">
                <Err inputString={null} errors={[formulaError, valuationError, formulaEvalError || "Valuation result is undefined."]} />
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>
        </Col>        
      </Row>
    </div>
  );
};

export default FormulaField;