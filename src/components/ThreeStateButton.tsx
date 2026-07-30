import React from 'react';
import { Button } from 'react-bootstrap';
import { SelectedTruthValue } from '../store/allValuationsSlice';
import { CheckLg, ExclamationCircle } from 'react-bootstrap-icons';

interface ThreeStateButtonProps {
  value: SelectedTruthValue;
  onChange: () => void;
  isChoiceCorrect?: boolean | null;
  mode?: 'formula' | 'atom';
  disabled: boolean;
}

const ThreeStateButton: React.FC<ThreeStateButtonProps> = ({
  value, 
  onChange, 
  isChoiceCorrect = null,
  mode = 'formula',
  disabled = false,
}) => {

  const getVariant = (): string => {
    switch(value) {
      case 'true': return 'success';
      case 'false': return 'danger';
      default: return 'outline-secondary';
    }
  };
  
  const getText = (): string => {
    if (mode === 'atom') {
      switch(value) {
        case 'true': return 'true';
        case 'false': return 'false';
        default: return 'true/false';
      }
    }

    // default, mode === formula
    switch(value) {
      case 'true': return '⊨ₚ';
      case 'false': return '⊭ₚ';
      default: return '⊨ₚ/⊭ₚ';
    }
  };

  const buttonWidth = mode === 'atom' ? '100px' : '70px';
  const checkResultIcon = mode === 'formula' && isChoiceCorrect !== null;
  
  return (
  // vyhodit CheckLg & ExclamationCircle do AllValuationsTable.tsx
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <Button 
        variant={getVariant()}
        className="py-1 px-1"
        onClick={onChange}
        style={{ width: buttonWidth, fontSize: '1.2rem' }}
        disabled={disabled}
      >
        <span>{getText()}</span>
      </Button>
      {checkResultIcon && (
        <span style={{ 
          position: 'absolute',
          left: `calc(50% + ${buttonWidth} / 2 + 4px)`,
          display: 'flex',
          alignItems: 'center',
          marginLeft: '4px',
        }}>
          {isChoiceCorrect === true && <CheckLg  className="text-success"/>}
          {isChoiceCorrect === false && <ExclamationCircle  className="text-danger"/>}
        </span>
      )}
    </div>
  );
};

export default ThreeStateButton;