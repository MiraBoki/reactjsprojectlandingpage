import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios';

// const BASEURL = `http://localhost:5000/api/contacts`;
const BASEURL = `https://reactjsexpressbackendserver.onrender.com/api/contacts`;

export const submitContactForm = createAsyncThunk('contactform/formsubmit',async(formdata,{rejectWithValue})=>{
   
    try{

        const res = await axios.post(`${BASEURL}/formsubmit`,formdata);
        console.log(formdata);
        
        return res.data;
        
    }catch(err){
        return rejectWithValue("Something went wrong in submit form!" , err.response?.data?.error);
    }

});

export const contactFormSubmit = createSlice({

    name:'contactforms',

    initialState:{
        loading:false,
        error:null,
        successMessage:null
    },


    reducers:{
        resetFormState:(state)=>{
            state.loading = false;
            state.error = null;
            state.successMessage = null;
        }
    },

    extraReducers:(builder)=>{
        builder 
            .addCase(submitContactForm.pending,(state)=>{
                console.log("pending");
                state.loading = true;
                state.error = null;
                state.successMessage = null;
            })
            .addCase(submitContactForm.fulfilled,(state,action)=>{
                console.log("fulfilled");
                state.loading = false;
                state.successMessage = action.payload;
            })
            .addCase(submitContactForm.rejected,(state,action)=>{
                console.log("rejected");
                state.error = action.payload;
            });
    }

});

export const {resetFormState} = contactFormSubmit.actions;
export default contactFormSubmit.reducer;