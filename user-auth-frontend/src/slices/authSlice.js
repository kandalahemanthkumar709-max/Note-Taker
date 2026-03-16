import { createSlice, createAsyncThunk } from  '@reduxjs/toolkit';
import axios from '../configure/axios';
export const registerUser = createAsyncThunk('auth/registerUser', async ({value, redirectToLogin},{rejectWithValue}) => {
        try {
            const response = await axios.post('/users/register', value);
            // console.log(response.data)
            alert('Registration successful! Check console for details.');
            redirectToLogin();
            return response.data;
        } catch (error) {
            const mess = error.response.data.error
            return rejectWithValue(mess);
            // console.log(error.response.data.error);
            // throw error;
        }
});
export const loginUser = createAsyncThunk('auth/loginUser', async({formData, redirect}, {rejectWithValue}) => {
        try{
            // will check if login credentials are correct and return token if successful
            const response = await axios.post('/users/login', formData);
            console.log(response.data);
            const token = response.data.token;
            localStorage.setItem('token', token);
            // onces the frendent receives the token, make another api call to get user account details and store it in the redux store
            const userResponse =  await axios.get('/users/account', {
                headers: {
                    Authorization: localStorage.getItem('token')
                }
            });
            // console.log(userResponse.data);
            redirect(); 
            return userResponse.data;    
        }catch(error){
            // console.log(error.response.data);
            const mess = error.response.data.error
            // console.log("error in loginUser :", mess);  
            return rejectWithValue(mess);
        }
})
export const fetchUserDetails = createAsyncThunk('auth/fetchUserDetails', async (_,{rejectWithValue}) => {
        try {
            const response = await axios.get('/users/account',{ headers : { Authorization : localStorage.getItem('token')}})
            // console.log("User details fetched:", response.data);
            return response.data;
        }catch(error){
                const mess = error.response.data.error
                return rejectWithValue(mess);
        }
})
const authSlice = createSlice({
    name : 'auth',
    initialState : {
        user : null,
        isAuthenticated : false,
        error : null,
        fieldErrors : {},
    },
    reducers : {
        clearFieldError: (state, action) => {
            delete state.fieldErrors[action.payload];
        },
        clearAllErrors: (state) => {
            state.fieldErrors = {};
            state.error = null;
        },
        logOut: (state) => {
            state.user = null;
            state.isAuthenticated = false;
        }   
    },
    extraReducers : (builder) => {
        builder.addCase(registerUser.rejected, (state,action) => {
            state.error = action.payload;
            if (typeof action.payload === 'object') {
                state.fieldErrors = action.payload;
            }
        });
        builder.addCase(loginUser.rejected, (state, action) => {
            state.error = action.payload;
            if (typeof action.payload === 'object') {
                state.fieldErrors = action.payload;
            }
        });
        builder.addCase(registerUser.fulfilled, (state) => {
            state.error = null;
            state.fieldErrors = {};
        });
        builder.addCase(loginUser.fulfilled, (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.error = null;
            state.fieldErrors = {};
        });
        builder.addCase(fetchUserDetails.rejected, (state, action) => {
            state.error = action.payload;
        });
        builder.addCase(fetchUserDetails.fulfilled, (state,action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.error = null;
        })
    }
});
export const { clearFieldError, clearAllErrors, logOut } = authSlice.actions;
export default authSlice.reducer;