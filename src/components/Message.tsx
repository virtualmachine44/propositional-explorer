import React from 'react';
import { useDispatch } from 'react-redux';
import { GamePlayer } from '../store/formulasSlice';
import { changeGameStep } from '../store/formulasSlice';

interface MessageProps {
  message: React.ReactNode;
  turn: GamePlayer;
  stepIndex: number;
  formulaIndex: number;
}

const Message: React.FC<MessageProps> = ({ message, turn, stepIndex, formulaIndex }) => {
  const dispatch = useDispatch();
  const isPlayer = turn === GamePlayer.PLAYER;

  const bubbleAppearancePlayer = 'p-3 mb-1 bg-primary text-white ms-auto rounded-start-5 rounded-bottom-5'; 
  const bubbleAppearanceWorld = 'p-3 mb-1 bg-light text-dark me-auto rounded-end-5 rounded-bottom-5';

  const handleChange = () => {
    if (stepIndex !== undefined && formulaIndex !== undefined) {
      dispatch(changeGameStep({
        formulaIndex: formulaIndex,
        stepIndex: stepIndex-1
      }));
    }
  }

  return (
    <div className={`d-flex mb-2 ${isPlayer ? 'justify-content-end' : 'justify-content-start'}`}>
      {isPlayer ? (
        <div className="d-flex align-items-center justify-content-end">
          <div className='mb-1' style={{ minWidth: '3.7rem' }}>
            {stepIndex !== 0 &&(
              <button
                type="button"
                className="btn text-primary p-0 me-2"
                onClick={handleChange}
                aria-label="Change"
              >
                Change
              </button>
            )}
          </div>
          <div className={bubbleAppearancePlayer} style={{ maxWidth: '90%' }} >
            <p className="mb-0">{message}</p>
          </div>
        </div>
      ) : (
        <div className={bubbleAppearanceWorld} style={{ maxWidth: '90%' }} >
          <p className="mb-0">{message}</p>
        </div>
      )}
    </div>
  );
};

export default Message;