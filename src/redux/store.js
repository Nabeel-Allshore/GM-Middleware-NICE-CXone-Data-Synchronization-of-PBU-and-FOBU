import { configureStore } from '@reduxjs/toolkit';
import loginReducer from './feature/login/loginSlice';
import syncReducer from './feature/login/syncSlice';
import niceXconeSettingReducer from './feature/niceXconeSettingSlice';

// --- Load from localStorage
const loadFromLocalStorage = () => {
  try {
    const serializedState = localStorage.getItem('reduxState');
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch (e) {
    console.warn('Could not load state', e);
    return undefined;
  }
};

// --- Save to localStorage
const saveToLocalStorage = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('reduxState', serializedState);
  } catch (e) {
    console.warn('Could not save state', e);
  }
};

export const store = configureStore({
  reducer: {
    user: loginReducer,
    sync: syncReducer,
    setting: niceXconeSettingReducer,
  },
  preloadedState: loadFromLocalStorage(),
});

store.subscribe(() => {
  saveToLocalStorage({
    user: store.getState().user,
  });
});