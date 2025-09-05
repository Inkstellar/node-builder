import { configureStore } from '@reduxjs/toolkit'
import typographyReducer from './typographySlice'

export const store = configureStore({
  reducer: {
    typography: typographyReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
