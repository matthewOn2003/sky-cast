// src/context/appReducer.ts

import { CityInfo } from '@/types/geocoding';
import { AppError } from '@/types/api';

export type AppAction =
  | { type: 'SET_CITY'; payload: CityInfo }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: AppError | null }
  | { type: 'TOGGLE_THEME' }
  | { type: 'CLEAR_ERROR' };

export interface AppState {
  selectedCity: CityInfo | null;
  isGlobalLoading: boolean;
  globalError: AppError | null;
  theme: 'light' | 'dark';
}

export const initialState: AppState = {
  selectedCity: null,
  isGlobalLoading: false,
  globalError: null,
  theme: 'light',
};

/**
 * 负责全局应用状态流转的核心状态分发纯函数
 */
export const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_CITY':
      return { ...state, selectedCity: action.payload };
    case 'SET_LOADING':
      return { ...state, isGlobalLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, globalError: action.payload };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'CLEAR_ERROR':
      return { ...state, globalError: null };
    default:
      return state;
  }
};