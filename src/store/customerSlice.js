import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios';

const APIURL = `https://dummyjson.com/users?limit=`;

export const fetchCustomers = createAsyncThunk('customers/fetchCustomers',async({limit=24}={})=>{
   
    const {data} = await axios.get(`${APIURL}${limit}`);
    // console.log(data);
    // console.log(data.users);

    const customers = data.users.map(user=>({
        id:user.id,
        name:`${user.firstName} ${user.lastName}`,
        company:`${user.company.name}`,
        title:`${user.company.title}`,
        city:`${user.address.city}`,
        avatar:user.image,
        review:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Obcaecati suscipit delectus dignissimos quisquam iure consequuntur.",
        favourite:false,
        rating:(user.id % 5) + 1, // 1 to 5
    }));

    // console.log(customers);
    

    return customers;

});

export const customerSlice = createSlice({

    name:'customers',

    initialState:{
        datas:[],
        loading:false,
        error:null
    },

    reducers:{
        toggleFavourite(state,action){
            const id = action.payload;
            const founddata = state.datas.find(data=> data.id === id);
            if(founddata) founddata.favourite = !founddata.favourite;
        }
    },

    extraReducers:(builder)=>{
        builder 
            .addCase(fetchCustomers.pending,(state)=>{
                console.log("pending");
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCustomers.fulfilled,(state,action)=>{
                console.log("fulfilled");
                state.loading = false;
                state.datas = action.payload;
            })
            .addCase(fetchCustomers.rejected,(state,action)=>{
                console.log("rejected");
                state.error = action.error.message || "Fail to load customers data!";
            });
    }

});

export const {toggleFavourite} = customerSlice.actions;
export default customerSlice.reducer;