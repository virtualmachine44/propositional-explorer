import { useEffect } from 'react';
import { Provider } from 'react-redux';
import App from './App';
import { AppStateSchema } from './stateSchema';
import { createStore } from './store/store';
import { CellContext, LogicContext } from './logicContext';

export interface PrepareResult {
  instance: any;
  getState: (instance: any) => any;
}

export function prepare(initialState?: unknown): PrepareResult {
  console.log('prepare() called with initialState:', initialState);
  
  // pouzije sa createStore factory zo store.ts
  const store = createStore();
  
  if (initialState) {
    try {
      const validatedState = AppStateSchema.parse(initialState);
      console.log('State validated successfully, restoring:', validatedState);
      store.dispatch({ type: 'RESTORE_STATE', payload: validatedState });
    } catch (error) {
      console.error('Invalid state:', error);
    }
  }

  console.log('Store created with state:', store.getState());

  const instance = {
    store,
    handleStoreChange: undefined as (() => void) | undefined,
  };

  return {
    instance,
    getState: (instance: any) => {
      console.log('getState called');
      const state = instance.store.getState();
      console.log('Raw state:', JSON.stringify(state, null, 2));
      
      try {
        const parsed = AppStateSchema.parse(state);
        console.log('Parsed state:', JSON.stringify(parsed, null, 2));
        return parsed;
      } catch (error) {
        console.error('Zod validation error:', error);
        return state;
      }
    },
  };
}

interface AppComponentProps {
  instance: any;
  onStateChange: () => void;
  isEdited: boolean;
  context?: CellContext;
  proof?: any;
  updateProofVerdict?: (verdict: boolean) => void;
}

export function AppComponent({ 
  instance, 
  onStateChange, 
  isEdited,
  context
}: AppComponentProps): JSX.Element {
  const store = instance.store;

  console.log('AppComponent rendering with store:', store);
  console.log('Store state:', store.getState());

  useEffect(() => {
    console.log('AppComponent mounted, setting handleStoreChange');
    instance.handleStoreChange = onStateChange;
    
    if (onStateChange) {
      const currentState = store.getState();
      console.log('Init state being sent to workbook:', currentState);
      onStateChange();
    }
    
    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      console.log('Store changed, notifying workbook');
      if (instance.handleStoreChange) {
        instance.handleStoreChange();
      }
    });
    
    return () => {
      console.log('AppComponent unmounting, cleaning up');
      instance.handleStoreChange = undefined;
      unsubscribe();
    };
  }, [instance, onStateChange, store]);

  return (
    <Provider store={store}>
      <LogicContext.Provider value={context}>
        <App viewOnlyMode={!isEdited} />
      </LogicContext.Provider>
    </Provider>
  );
}

export default { prepare, AppComponent };