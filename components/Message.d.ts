import { default as React } from 'react';
import { GamePlayer } from '../store/formulasSlice';
interface MessageProps {
    message: React.ReactNode;
    turn: GamePlayer;
    stepIndex: number;
    formulaIndex: number;
}
declare const Message: React.FC<MessageProps>;
export default Message;
