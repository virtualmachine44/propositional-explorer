import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from './store';
import { z } from 'zod';


export enum TabType {
  oneVal = 'oneValuation',
  allVal = 'allValuations'
}

export const tabsSliceSchema = z.object({
  activeTab: z.enum(TabType),
});

export type TabState = z.infer<typeof tabsSliceSchema>;

const initialState: TabState = {
  activeTab: TabType.allVal,
};

const tabsSlice = createSlice({
  name: 'tabs',
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<TabType>) => {
      state.activeTab = action.payload;
    },
  },
});

export const { setActiveTab } = tabsSlice.actions;
export const selectActiveTab = (state: RootState) => state.tabs.activeTab;
export default tabsSlice.reducer;