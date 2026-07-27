import { configureStore, combineReducers } from '@reduxjs/toolkit';
import languageReducer from './languageSlice';
import formulasReducer from './formulasSlice';
import valuationReducer from './valuationSlice';
import tabsReducer from './tabsSlice';
import allValuationsReducer from './allValuationsSlice';

const combinedReducer = combineReducers({
  language: languageReducer,
  formulas: formulasReducer,
  valuation: valuationReducer,
  tabs: tabsReducer,
  allValuations: allValuationsReducer,
});

export const rootReducer = (state: any, action: any) => {
  if (action.type === 'RESTORE_STATE') {
    console.log('Restoring full state:', action.payload);
    return action.payload;
  }
  return combinedReducer(state, action);
};

// pre AC workbook instances
export const createStore = () => {
  console.log('store.ts AC Creating new store instance');
  return configureStore({
    reducer: rootReducer,
  });
};

// pre main.tsx (local dev)
const store = configureStore({
  reducer: rootReducer,
});

export default store;

export type RootState = ReturnType<typeof combinedReducer>;
export type AppDispatch = typeof store.dispatch;