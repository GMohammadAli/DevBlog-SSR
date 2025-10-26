import { configureStore } from "@reduxjs/toolkit";
import blogsReducer from "@/lib/slices/blogsSlice";

// Configure store normally
export const makeStore = () =>
  configureStore({
    reducer: {
      blogs: blogsReducer,
    },
    devTools: true, // enable Redux dev tools
  });

// type for makeStore
export type AppStore = ReturnType<typeof makeStore>;
//root state and dispatch types
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
