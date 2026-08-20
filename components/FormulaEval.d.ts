import { default as React } from 'react';
interface FormulaEvalProps {
    index: number;
    truthValue: string;
    valuationResult: string | undefined;
    prepareNextStep: any;
    isGameValidated: boolean;
    onDropdownChange?: (index: number, value: string) => void;
    viewOnlyMode?: boolean;
}
declare const FormulaEval: React.FC<FormulaEvalProps>;
export default FormulaEval;
