import { configureStore } from "@reduxjs/toolkit";
import prefsReducer from "./prefsSlice";
import { weatherApi } from "./weatherApi";
import { writeStoredPrefs } from "@/utils/storage";

export const store = configureStore({
  reducer: {
    prefs: prefsReducer,
    [weatherApi.reducerPath]: weatherApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(weatherApi.middleware),
});

// Persist preferences only after hydration, so an empty first render never overwrites saved values.
store.subscribe(() => {
  const { prefs } = store.getState();
  if (!prefs.hydrated) return;
  writeStoredPrefs(prefs);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
