import { default as React } from 'react';
import { SelectedTruthValue } from '../store/allValuationsSlice';
import { TabType } from '../store/tabsSlice';
interface ThreeStateButtonProps {
    valueAllVal: SelectedTruthValue | null;
    valueOneVal: string | null;
    onChange: () => void;
    mode?: TabType;
    disabled: boolean;
}
declare const ThreeStateButton: React.FC<ThreeStateButtonProps>;
export default ThreeStateButton;
