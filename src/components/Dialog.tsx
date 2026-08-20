import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Button } from 'react-bootstrap';
import Message from './Message';
import { GamePlayer, continueGameStep, selectGameLog, selectValuationCheck, selectAreAllAtomsValuated } from '../store/formulasSlice';
import { RootState } from '../store/store';
import { SignedType, Valuation } from '../lib/Formula';
import { InlineMath } from 'react-katex';
import { selectValuation } from '../store/valuationSlice';
import { selectCurrentExploredRow } from '../store/allValuationsSlice';

interface DialogProps {
  prepareNextStep?: any;
  handleAddGameStep?: (turn: GamePlayer, selectedSubformulaIndex: number) => void;
  mainFormulaIndex: number;
}

const Dialog: React.FC<DialogProps> = ({ prepareNextStep, handleAddGameStep, mainFormulaIndex }) => {
  const dispatch = useDispatch();
  const gameLog = useSelector((state: RootState) => selectGameLog(state, mainFormulaIndex));
  const valuation: Valuation = useSelector((state: RootState) => selectValuation(state));
  const valuationCheck = useSelector((state: RootState) => selectValuationCheck(state, mainFormulaIndex));
  const valuationResult = valuationCheck?.result;
  const areAllAtomsValuated = useSelector(selectAreAllAtomsValuated);
  const currentExploredRow = useSelector(selectCurrentExploredRow);
  const valuationId = currentExploredRow !== null ? `v_{${currentExploredRow + 1}}` : 'v';

  if(!areAllAtomsValuated) {
    return (
      <div>
        <Card className='mt-3 mb-3'>
          <Card.Body>
            <p>Valuation <InlineMath math={valuationId} /> has undefined atoms. Define the truth value of all atoms first.</p>
          </Card.Body>
        </Card>
      </div>
    );
  }

  if(gameLog[0] === undefined) {
    return (
      <div>
        <Card className='mt-3 mb-3'>
          <Card.Body>
            <p>Select the truth value of this formula first.</p>
          </Card.Body>
        </Card>
      </div>
    );
  }

  interface MessageBubble {
    text: React.ReactNode;
    turn: GamePlayer;
    stepIdxInGameLog: number;
  }

  const allMessageBubbles: MessageBubble[] = [];

  gameLog.forEach((step, index) => {
    const gameLogStepStr = `${step.sign ? '⊨ₚ' : '⊭ₚ'} ${step.f.toString()}`;

    if (step.turn == GamePlayer.PLAYER) {
      allMessageBubbles.push({
        text: <>I assume that <InlineMath math={valuationId} /> {gameLogStepStr}.</>,
        turn: step.turn,
        stepIdxInGameLog: index,
      });

      const whoseTurnBasedOnType = step.f.signedType(step.sign as boolean);
      if (whoseTurnBasedOnType === SignedType.Beta) {
        const optionsToChoose = step.f.signedSubfs(step.sign as boolean);
        allMessageBubbles.push({
          text: <>Since you assume that <InlineMath math={valuationId} /> {gameLogStepStr}, which of the following statements is true?</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });

        allMessageBubbles.push({
          text: <>1. <InlineMath math={valuationId} /> {optionsToChoose[0].sign ? '⊨ₚ' : '⊭ₚ'}{optionsToChoose[0].f.toString()} <br/> 
                  2. <InlineMath math={valuationId} /> {optionsToChoose[1].sign ? '⊨ₚ' : '⊭ₚ'}{optionsToChoose[1].f.toString()}</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });
      }

      if (whoseTurnBasedOnType == SignedType.Alpha) {
        allMessageBubbles.push({
          text: <>You assume that <InlineMath math={valuationId} /> {gameLogStepStr}.</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });
      }
    }

    if (step.turn == GamePlayer.WORLD) {
      allMessageBubbles.push({
        text: <>Continue.</>,
        turn: GamePlayer.PLAYER,
        stepIdxInGameLog: index,
      });

      allMessageBubbles.push({
        text: <>Then, <InlineMath math={valuationId} /> {gameLogStepStr}.</>,
        turn: GamePlayer.WORLD,
        stepIdxInGameLog: index,
      });

      const whoseTurnBasedOnType = step.f.signedType(step.sign as boolean);
      if (whoseTurnBasedOnType === SignedType.Beta) {
        const optionsToChoose = step.f.signedSubfs(step.sign as boolean);
        allMessageBubbles.push({
          text: <>Which of the following statements is true?</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });

        allMessageBubbles.push({
          text: <>1. <InlineMath math={valuationId} /> {optionsToChoose[0].sign ? '⊨ₚ' : '⊭ₚ'}{optionsToChoose[0].f.toString()} <br/> 
                  2. <InlineMath math={valuationId} /> {optionsToChoose[1].sign ? '⊨ₚ' : '⊭ₚ'}{optionsToChoose[1].f.toString()}</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });
      }
    }

    const noSubFs = step.f.signedSubfs(step.sign as boolean);

    if (noSubFs.length === 0) {      
      if (prepareNextStep.result === 'Loss' && valuationResult === "Incorrect") {
        allMessageBubbles.push({
          text:<>However, since <InlineMath math={valuationId}/>({step.f.toString()}) = {valuation[step.f.toString()] ? 'true' : 'false'}, <strong>you lose</strong>.</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });

        allMessageBubbles.push({
          text:<>Your initial assumption that <InlineMath math={valuationId} /> {gameLog[0].sign ? '⊨ₚ' : '⊭ₚ'} {gameLog[0].f.toString()} is <strong>incorrect</strong>.</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });
      }

      if (prepareNextStep.result === 'Loss' && valuationResult === "Correct") {
        allMessageBubbles.push({
          text:<>However, since <InlineMath math={valuationId}/>({step.f.toString()}) = {valuation[step.f.toString()] ? 'true' : 'false'}, <strong>you lose</strong>.</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });

        allMessageBubbles.push({
          text:<><strong>You could have won, though.</strong> Your initial assumption that <InlineMath math={valuationId} /> {gameLog[0].sign ? '⊨ₚ' : '⊭ₚ'} {gameLog[0].f.toString()} is correct. Find incorrect intermediate answers and correct them!</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });
      }

      if (prepareNextStep.result === 'Win') {
        allMessageBubbles.push({
          text: <><strong>You win!</strong> ✨ Indeed <InlineMath math={valuationId} /> {gameLogStepStr}, since <InlineMath math={valuationId}/>({step.f.toString()}) = {valuation[step.f.toString()] ? 'true' : 'false'}.</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });

        allMessageBubbles.push({
          text:<>Your initial assumption that <InlineMath math={valuationId} /> {gameLog[0].sign ? '⊨ₚ' : '⊭ₚ'} {gameLog[0].f.toString()} is <strong>correct</strong>.</>,
          turn: GamePlayer.WORLD,
          stepIdxInGameLog: index,
        });
      }
    }
    
  })

  return (
    <div>
    <Card className='mt-3 mb-3'>
      <Card.Body>

        <div className="d-flex flex-column">
          {allMessageBubbles.map((item, index) => (
          <Message key={index} message={item.text} turn={item.turn} stepIndex={item.stepIdxInGameLog} formulaIndex={mainFormulaIndex} />
          ))}
        </div>

        {prepareNextStep && (
          <div className="mt-4 d-flex flex-column align-items-center">

            {prepareNextStep.turn === GamePlayer.WORLD && prepareNextStep.subformulaIndex !== undefined && ( 
              <Button
                onClick={() => handleAddGameStep?.(GamePlayer.WORLD, prepareNextStep.subformulaIndex)}
                className="mt-3"
                variant="outline-primary"
              >
                Continue
              </Button>
            )}

            {prepareNextStep.turn === GamePlayer.WORLD && prepareNextStep.subformulas?.length === 2 && (
                <Button
                onClick={() => {
                  const randomSubFIndex = Math.floor(Math.random() * 2);
                  dispatch(
                    continueGameStep({ 
                    index: mainFormulaIndex,
                    turn: GamePlayer.WORLD,
                    randomSubFIndex: randomSubFIndex,
                    })
                  );
                }}
                className="mt-3"
                variant="outline-primary"
              >
                Continue
              </Button>
            )}

            {prepareNextStep.turn === GamePlayer.PLAYER && prepareNextStep.subformulas && (
              <div className="mt-3 d-flex gap-3">
                <Button
                  onClick={() => handleAddGameStep?.(GamePlayer.PLAYER, 0)}
                  variant="outline-primary"
                >
                  <InlineMath math={valuationId} /> {prepareNextStep.subformulas[0].sign ? '⊨ₚ' : '⊭ₚ'}
                  {prepareNextStep.subformulas[0].f.toString()}
                </Button>
                <Button
                  onClick={() => handleAddGameStep?.(GamePlayer.PLAYER, 1)}
                  variant="outline-primary"
                >
                  <InlineMath math={valuationId} /> {prepareNextStep.subformulas[1].sign ? '⊨ₚ' : '⊭ₚ'}
                  {prepareNextStep.subformulas[1].f.toString()}
                </Button>
              </div>
            )}
          </div>
        )}
      </Card.Body>
    </Card>
    </div>
  );
};

export default Dialog;
