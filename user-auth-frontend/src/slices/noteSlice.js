import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../configure/axios";

export const addNote = createAsyncThunk('note/addNote', async ({formData,redirect},{rejectWithValue}) => {
        try {
            const response = await axios.post('/notes',formData,{
            headers : {
                Authorization : localStorage.getItem('token')
            }
        })
        console.log("Note added:", response.data);  
        redirect();
        return response.data;
        }catch(error){
            const mess = error.response.data
            console.log(mess);
            return rejectWithValue(mess);
        }
})

export const updateNote = createAsyncThunk('note/updateNote', async ({_id, formData, redirect},{rejectWithValue}) => {
    try {
        const response = await axios.put(`/notes/${_id}`, formData, {
            headers : {
                Authorization : localStorage.getItem('token')
            }
        })
        console.log("Note updated:", response.data);  
        redirect();
        return response.data;
    }catch(error){
        const mess = error.response?.data || "update failed";
        console.log(mess);
        return rejectWithValue(mess);
    }
})
export const removeNote = createAsyncThunk('note/removeNote', async (_id,{rejectWithValue} )=>{
    try {
        const response = await axios.delete(`/notes/${_id}`,{
            headers : {
                Authorization : localStorage.getItem('token')
            }
        })
        return response.data;
    }catch(error){
        const mess = error.response?.data?.error || "delete failed";
        console.log(mess);
        return rejectWithValue(mess);
    }
}) 

export const fetchNotes = createAsyncThunk('note/fetchNotes', async (_,{rejectWithValue} )=>{
    try {
        const response = await axios.get('/notes',{
            headers : {
                Authorization : localStorage.getItem('token')
            }
        })
        // console.log("Fetched notes:", response.data);
        return response.data;
    }catch(error){
        const mess = error.response.data
        console.log(mess);
        return rejectWithValue(mess);
    }
})

const noteSlice = createSlice({
    name : 'note',
    initialState : {
        data : [],
        isLoggedIn : false,
        error : null,
    },
    extraReducers : (builder) =>{
        builder.addCase(fetchNotes.fulfilled, (state,action) => {
            state.data = action.payload;
            state.error = null;
            state.isLoggedIn = true;
        })
        builder.addCase(addNote.fulfilled, (state,action) => {
            state.data.push(action.payload);
            state.error = null;
            state.isLoggedIn = true;
        })
        builder.addCase(removeNote.fulfilled, (state,action) => {
            state.data = state.data.filter(note => note._id !== action.payload._id);
            state.error = null;
        })
        builder.addCase(updateNote.fulfilled, (state,action) => {
            const index = state.data.findIndex(note => note._id === action.payload._id);
            if (index !== -1) {
                state.data[index] = action.payload;
            }
            state.error = null;
        })
    }
})
export default noteSlice.reducer;