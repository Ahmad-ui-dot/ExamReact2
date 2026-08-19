import { configureStore } from '@reduxjs/toolkit'
import  TodoSlice  from './Todostore'

export default configureStore({
  reducer: {
    data : TodoSlice
  },
})