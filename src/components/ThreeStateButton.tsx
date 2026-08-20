import React from 'react';
import { Button } from 'react-bootstrap';
import { SelectedTruthValue } from '../store/allValuationsSlice';
import { TabType } from '../store/tabsSlice';

interface ThreeStateButtonProps {
  valueAllVal: SelectedTruthValue | null;
  valueOneVal: string | null;
  onChange: () => void;
  mode?: TabType;
  disabled: boolean;
}

const ThreeStateButton: React.FC<ThreeStateButtonProps> = ({
  valueAllVal,
  valueOneVal,
  onChange, 
  mode,
  disabled = false,
}) => {

  const getVariant = (): string => {
    if (mode === TabType.allVal) {
      switch(valueAllVal) {
        case 'true': return 'success';
        case 'false': return 'danger';
        default: return 'outline-secondary';
      }
    }

    if (mode === TabType.oneVal) {
      switch(valueOneVal) {
        case '1': return 'success';
        case '0': return 'danger';
        default: return 'outline-secondary';
      }
    }

    return 'outline-secondary';
  };
  
  const getText = (): string => {
    if (mode === TabType.allVal) {
      switch(valueAllVal) {
        case 'true': return '⊨ₚ';
        case 'false': return '⊭ₚ';
        default: return '⊨ₚ/⊭ₚ';
      }
    }

    if (mode === TabType.oneVal) {
      switch(valueOneVal) {
        case '1': return '⊨ₚ';
        case '0': return '⊭ₚ';
        default: return '⊨ₚ/⊭ₚ';
      }
    }

    return '⊨ₚ/⊭ₚ';
  };

  const buttonWidth = mode === TabType.oneVal ? '5.5rem' : '4.2rem';
  const buttonClassName = mode === TabType.oneVal ? 'py-1 px-1 rounded-0' : 'py-1 px-1';
  
  
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <Button 
        variant={getVariant()}
        className={buttonClassName}
        onClick={onChange}
        style={{ width: buttonWidth, fontSize: '1.2rem' }}
        disabled={disabled}
      >
        <span>{getText()}</span>
      </Button>
    </div>
  );
};

export default ThreeStateButton;