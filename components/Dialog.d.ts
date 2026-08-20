import { default as React } from 'react';
import { GamePlayer } from '../store/formulasSlice';
interface DialogProps {
    prepareNextStep?: any;
    handleAddGameStep?: (turn: GamePlayer, selectedSubformulaIndex: number) => void;
    mainFormulaIndex: number;
}
declare const Dialog: React.FC<DialogProps>;
export default Dialog;
