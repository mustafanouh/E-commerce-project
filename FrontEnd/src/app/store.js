import { configureStore } from '@reduxjs/toolkit'
import { CalcSlice } from '../features/calc/calcSlice'

export default configureStore({
  reducer: {
    calc:CalcSlice.reducer
  }
})