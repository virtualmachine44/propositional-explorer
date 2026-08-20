import { default as React } from 'react';
import { FormulaState } from '../store/formulasSlice';
interface FormulaFieldProps {
    formula: FormulaState;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onDropdownChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    onRemove: () => void;
    index: number;
    viewOnlyMode?: boolean;
}
declare const FormulaField: React.FC<FormulaFieldProps>;
export default FormulaField;
