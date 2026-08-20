import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Form, Button, Col, InputGroup, Row } from 'react-bootstrap';
import { InlineMath } from 'react-katex';
import { RootState, AppDispatch } from '../store/store';
import { selectLastSubsf, addGameStep, GamePlayer, updateDropdownValue, validateAndTruncate, selectParsedFormula } from '../store/formulasSlice';
import Dialog from './Dialog';
import { CheckLg, ExclamationCircle, QuestionCircle } from 'react-bootstrap-icons';
import { TabType } from '../store/tabsSlice';
import ThreeStateButton from './ThreeStateButton';
import { selectCurrentExploredRow } from '../store/allValuationsSlice';

interface FormulaEvalProps {
  index: number;
  truthValue: string;
  valuationResult: string | undefined;
  prepareNextStep: any;
  isGameValidated: boolean;
  onDropdownChange?: (index: number, value: string) => void;
  viewOnlyMode?: boolean;
}

const FormulaEval: React.FC<FormulaEvalProps> = ({ 
  index, 
  truthValue, 
  valuationResult, 
  prepareNextStep,
  isGameValidated,
  onDropdownChange,
  viewOnlyMode=false,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [showDialog, setShowDialog] = useState(false);
  const [gameLogTest, setGameLog] = useState<string[]>([]);
  const lastSubformula = useSelector((state: RootState) => selectLastSubsf(state, index));
  const currentExploredRow = useSelector(selectCurrentExploredRow);
  const valuationId = currentExploredRow !== null ? `v_{${currentExploredRow + 1}}` : 'v';
  const formula = useSelector((state: RootState) => state.formulas.formulas[index]);
  const displayName = !!formula.name ? formula.name : `\\varphi_{${index + 1}}`;

  const handleAddGameStep = (turn: GamePlayer, selectedSubformulaIndex: number) => {
    dispatch(addGameStep({ index, step: { turn, selectedSubformulaIndex } }));
    setGameLog((prevLog) => [
      ...prevLog,
      Array.isArray(lastSubformula) ? '' : lastSubformula?.f.toString() || ''
    ]);
  };

  // const onDropdownChangeLocal = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   const value = e.target.value;
  //   dispatch(updateDropdownValue({ index, value }));
  //   dispatch(validateAndTruncate(index));
  //   onDropdownChange?.(index, value);
  // };

  const onDropdownChangeLocal = () => {
    const nextValue = 
      truthValue === '0/1' ? '0' :
      truthValue === '0' ? '1' :
      '0/1';
    
    dispatch(updateDropdownValue({ index, value: nextValue }));
    dispatch(validateAndTruncate(index));
    onDropdownChange?.(index, nextValue);
  };

  const buttonVariant = !isGameValidated && valuationResult === undefined
  ? 'warning'
  : isGameValidated && prepareNextStep?.result === 'Win'
    ? 'success'
    : !isGameValidated && prepareNextStep?.result === 'Loss'
      ? 'danger'
      : 'warning';

  const buttonText = 
    !isGameValidated && valuationResult === undefined
      ? 'Verify'
      : isGameValidated && prepareNextStep?.result === 'Win' && showDialog === false
        ? 'Show verification'
        : isGameValidated && prepareNextStep?.result === 'Win' && showDialog === true
          ? 'Hide verification'
          : !isGameValidated && prepareNextStep?.result === 'Loss' && showDialog === false
            ? 'Show failed verification'
            : !isGameValidated && prepareNextStep?.result === 'Loss' && showDialog === true
              ? 'Hide failed verification'
              : 'Verify';

  const message = 
    !isGameValidated && valuationResult === undefined
      ? { text: 'Not verified!', color: 'var(--bs-warning-text-emphasis)' }
      : isGameValidated && prepareNextStep?.result === 'Win'
        ? { text: 'Verified!', color: 'var(--bs-form-valid-color)' }
        : !isGameValidated && prepareNextStep?.result === 'Loss'
            ? { text: 'Failed verification!', color: 'var(--bs-form-invalid-color)' }
            : { text: 'Not verified!', color: 'var(--bs-warning-text-emphasis)' };

  const isWin = isGameValidated && prepareNextStep?.result === 'Win';
  const isLoss = !isGameValidated && prepareNextStep?.result === 'Loss';

  return (
    <>
      <Row className="align-items-center">
        <Col xs="auto" className='ps-0'>
          <Form.Group className='mb-0'>
            <InputGroup>
              <InputGroup.Text>
                <InlineMath math={valuationId} />
              </InputGroup.Text>
              
              <ThreeStateButton
                valueAllVal={null}
                valueOneVal={truthValue}
                onChange={onDropdownChangeLocal}
                mode={TabType.oneVal}
                disabled={viewOnlyMode}
              />
              
              <InputGroup.Text>
                <InlineMath math={`${displayName}`} />
              </InputGroup.Text>
            </InputGroup>
          </Form.Group>
        </Col>

        <Col xs="auto" className='px-0'>
          <div className="d-flex align-items-center gap-4 px-0 mx-0">
            {isWin && (
              <CheckLg className="text-success" style={{ fontSize: '1.2rem' }} />
            )}
            {isLoss && (
              <ExclamationCircle className="text-danger" style={{ fontSize: '1.2rem' }} />
            )}
            {!isWin && !isLoss && (
              <QuestionCircle className="text-secondary" style={{ fontSize: '1.2rem' }} />
            )}

            {!viewOnlyMode && (
            <Button
              variant={buttonVariant}
              onClick={() => setShowDialog((prev) => !prev)}
            >
              {buttonText}
            </Button>
            )}
            
          </div>
        </Col>
      </Row>

      <Form.Control.Feedback type="valid">
        {message.text}
      </Form.Control.Feedback>

        <div
          style={{
            marginTop: "0.25rem",
            color: message.color,
          }}
        >
          {message.text}
        </div>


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