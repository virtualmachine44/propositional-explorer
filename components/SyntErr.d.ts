import { default as React } from 'react';
import { SyntaxError } from '@fmfi-uk-1-ain-412/js-fol-parser';
interface SyntErrProps {
    inputString: string;
    error: SyntaxError | null;
}
declare const SyntErr: React.FC<SyntErrProps>;
export default SyntErr;
