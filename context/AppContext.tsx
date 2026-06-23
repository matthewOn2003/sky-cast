// src/context/AppContext.tsx
'use client';

import { createContext, useContext, useReducer, ReactNode, Dispatch } from 'react';
import { AppState, AppAction, appReducer, initialState } from './appReducer';

interface AppContextValue {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}

const AppContext = createContext<AppContextValue | null>(null);

/**
 * 提供全局应用状态管理及分发能力的 React 上下文提供端组件
 */
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

/**
 * 供组件便捷获取全局上下文状态并具备边界防错检测的自定义 Hook
 */
export const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};