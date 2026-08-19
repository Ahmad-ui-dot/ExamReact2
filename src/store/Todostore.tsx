import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';
let api = "https://to-dos-api.softclub.tj/api/to-dos"
 let initialState = {
    data : [],
    isLoading : false
 }

 export const getUser = createAsyncThunk(
  "data/getUser",
  async()=>{
    try {
      let {data} = await axios.get(api)
      return data.data
    } catch (error) {
      console.error(error);
      
    }
  }
 )

 export const deleteUser = createAsyncThunk(
  "data/deleteUser",
   async(id , {dispatch})=>{
    try {
      await axios.delete(`${api}?id=${id}`)
      dispatch(getUser())
    } catch (error) {
      console.error(error);
      
    }
   }
 )
 export const deleteImage = createAsyncThunk(
  "data/deleteImage",
   async(id , {dispatch})=>{
    try {
      await axios.delete(`${api}/images/${id}`)
      dispatch(getUser())
    } catch (error) {
      console.error(error);
      
    }
   }
 )

 export const addUser = createAsyncThunk(
  "data/addUser",
  async(user , {dispatch})=>{
  
    try {
      await axios.post(api , user)
      dispatch(getUser())
    } catch (error) {
      console.error(error);
    }
  }
 )
 export const edituser = createAsyncThunk(
  
 )

export const TodoSlice = createSlice({
  name: 'data',
  initialState ,
  reducers: {},
  extraReducers : (builder)=>{
    builder
    .addCase(getUser.pending , (state)=>{
        state.isLoading = true
    })
    .addCase(getUser.fulfilled , (state , action)=>{
       state.data = action.payload
        state.isLoading = false
    })
    .addCase(getUser.rejected , (state)=>{
        state.isLoading = false
    })
  }
})
export default TodoSlice.reducer