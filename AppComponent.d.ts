import { CellContext } from './logicContext';
export interface PrepareResult {
    instance: any;
    getState: (instance: any) => any;
}
export declare function prepare(initialState?: unknown): PrepareResult;
interface AppComponentProps {
    instance: any;
    onStateChange: () => void;
    isEdited: boolean;
    context?: CellContext;
    proof?: any;
    updateProofVerdict?: (verdict: boolean) => void;
}
export declare function AppComponent({ instance, onStateChange, isEdited, context }: AppComponentProps): JSX.Element;
declare const _default: {
    prepare: typeof prepare;
    AppComponent: typeof AppComponent;
};
export default _default;
