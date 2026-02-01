import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios';

const APIURL = `https://dummyjson.com/products?limit=20&skip=0`;

export const fetchFurnitures = createAsyncThunk('furnitures/fetchFurniture',async()=>{
   
    const res = await axios.get(`${APIURL}`);
    console.log(res.data);
    
    console.log(res.data.products);
    return res.data.products;

});

export const furnitureSlice = createSlice({

    name:'furnitures',

    initialState:{
        datas:[],
        loading:false,
        error:null
    },

    extraReducers:(builder)=>{
        builder 
            .addCase(fetchFurnitures.pending,(state)=>{
                console.log("pending");
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchFurnitures.fulfilled,(state,action)=>{
                console.log("fulfilled");
                state.loading = false;
                state.datas = action.payload;
            })
            .addCase(fetchFurnitures.rejected,(state,action)=>{
                console.log("rejected");
                state.error = action.error.message;
            });
    }

});


export default furnitureSlice.reducer;