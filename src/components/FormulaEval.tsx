import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Form, Button, Col, InputGroup, Row } from 'react-bootstrap';
import { InlineMath } from 'react-katex';
import { RootState, AppDispatch } from '../store/store';
import { selectLastSubsf, addGameStep, GamePlayer, updateDropdownValue, validateAndTruncate, selectParsedFormula } from '../store/formulasSlice';
import Dialog from './Dialog';

interface FormulaEvalProps {
  index: number;
  truthValue: string;
  valuationResult: string | undefined;
  prepareNextStep: any;
  isGameValidated: boolean;
  onDropdownChange?: (index: number, value: string) => void;
}

const FormulaEval: React.FC<FormulaEvalProps> = ({ 
  index, 
  truthValue, 
  valuationResult, 
  prepareNextStep,
  isGameValidated,
  onDropdownChange 
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [showDialog, setShowDialog] = useState(false);
  const [gameLogTest, setGameLog] = useState<string[]>([]);
  const lastSubformula = useSelector((state: RootState) => selectLastSubsf(state, index));

  const handleAddGameStep = (turn: GamePlayer, selectedSubformulaIndex: number) => {
    dispatch(addGameStep({ index, step: { turn, selectedSubformulaIndex } }));
    setGameLog((prevLog) => [
      ...prevLog,
      Array.isArray(lastSubformula) ? '' : lastSubformula?.f.toString() || ''
    ]);
  };

  const onDropdownChangeLocal = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    dispatch(updateDropdownValue({ index, value }));
    dispatch(validateAndTruncate(index));
    onDropdownChange?.(index, value);
  };

  const buttonVariant = isGameValidated && valuationResult === 'Correct' && prepareNextStep?.result === 'Win'
    ? 'success'
    : 'primary';

  return (
    <>
      <Row className="align-items-center justify-content-between">
        <Col md="auto" className='px-0'>
          <InlineMath math={`A_{${index + 1}}`} />
        </Col>
        <Col>
          <Form.Group className='mb-0'>
            <InputGroup>
              <InputGroup.Text>
                <InlineMath math="v" />
              </InputGroup.Text>
              
              <Form.Select
                value={truthValue}
                onChange={onDropdownChangeLocal}
                isInvalid={valuationResult === 'Incorrect' && prepareNextStep?.result === 'Loss'}
                isValid={isGameValidated && valuationResult === 'Correct' && prepareNextStep?.result === 'Win'}
                
              >
                <option value="0/1">⊨ₚ/⊭ₚ</option>
                <option value="0">⊭ₚ</option>
                <option value="1">⊨ₚ</option>
              </Form.Select>
              
              <InputGroup.Text>
                <InlineMath math={`A_{${index + 1}}`} />
              </InputGroup.Text>
            </InputGroup>
          </Form.Group>
        </Col>

        <Col md="auto" className='px-0'>
          <Button
            variant={buttonVariant}
            onClick={() => setShowDialog((prev) => !prev)}
            style={{ width: '5.5rem' }}
          >
            {isGameValidated && valuationResult === 'Correct' && prepareNextStep?.result === 'Win'
              ? 'Verified'
              : 'Verify'}
          </Button>
        </Col>
      </Row>

      {showDialog && (
        <Dialog
          prepareNextStep={prepareNextStep}
          handleAddGameStep={handleAddGameStep}
          mainFormulaIndex={index}
        />
      )}
    </>
  );
};

export default FormulaEval;