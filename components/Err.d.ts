import { default as React } from 'react';
import { SyntaxError } from '@fmfi-uk-1-ain-412/js-fol-parser';
interface ErrProps {
    inputString: string | null;
    errors: (Error | SyntaxError | null)[];
}
declare const Err: React.FC<ErrProps>;
export default Err;
