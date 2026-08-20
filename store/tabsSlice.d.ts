import { RootState } from './store';
import { z } from 'zod';
export declare enum TabType {
    oneVal = "oneValuation",
    allVal = "allValuations"
}
export declare const tabsSliceSchema: z.ZodObject<{
    activeTab: z.ZodEnum<typeof TabType>;
}, z.core.$strip>;
export type TabState = z.infer<typeof tabsSliceSchema>;
export declare const setActiveTab: import('@reduxjs/toolkit').ActionCreatorWithPayload<TabType, "tabs/setActiveTab">;
export declare const selectActiveTab: (state: RootState) => TabType;
declare const _default: import('redux').Reducer<{
    activeTab: TabType;
}>;
export default _default;
