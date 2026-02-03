import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios';

// const BASEURL = `http://localhost:5000/api/contacts`;
const BASEURL = `https://reactjsexpressbackendserver.onrender.com/api/contacts`;

export const fetchClientsays = createAsyncThunk('contacts/clientsays',async()=>{
   
    const res = await axios.get(`${BASEURL}/clientsays`);
    return res.data;

});

export const contactClientsay = createSlice({

    name:'clientsays',

    initialState:{
        datas:[],
        loading:false,
        error:null
    },

    extraReducers:(builder)=>{
        builder 
            .addCase(fetchClientsays.pending,(state)=>{
                console.log("pending");
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchClientsays.fulfilled,(state,action)=>{
                console.log("fulfilled");
                state.loading = false;
                state.datas = action.payload;
            })
            .addCase(fetchClientsays.rejected,(state,action)=>{
                console.log("rejected");
                state.error = action.error.message;
            });
    }

});


export default contactClientsay.reducer;