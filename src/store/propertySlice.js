import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios';

const APIURL = `https://dummyjson.com/products?limit=`;

export const fetchProperties = createAsyncThunk('properties/fetchProperty',async({limit=24}={})=>{
   
    const {data} = await axios.get(`${APIURL}${limit}`);
    // console.log(data);
    // console.log(data.products);

    const cities = ["Tokyo","Kyoto","Yokohama","Osaka","Nara","Yangon"];
    const statuses = ["For Sale","For Rent","Sold Out"]

    const bedsList = [1,2,3,4,5];
    const bathsList = [1,2,3];


    const props = data.products.map((product,idx)=>({
        id:product.id,
        title:product.title,
        description:product.description,
        price:product.price,
        thumbnail:product.thumbnail || product.images?.[0],
        rating:product.rating,

        city:cities[idx % cities.length], // remainder 0 % 6 = 0 , 1.2.3.4.5. 6 % 6 = 0 , 0 1 2 3 4 5...
        status:statuses[idx % statuses.length], // 0 % 3 = 0 , 1 2 ,3 % 3 = 0 , 1 2...
        beds:bedsList[idx % bedsList.length], // 0 % 5 = 0,1,2,3,4,0,1,2...
        baths:bathsList[idx % bathsList.length], // 0 % 3 = 0,1,2,0,1,2...
        area: 600 + (idx % 10) * 100 // sqft 600 + 0 = 600 , 600 + 800 = 1400
    }));

    // console.log(props);

    return props;

});

export const propertySlice = createSlice({

    name:'properties',

    initialState:{
        datas:[],
        loading:false,
        error:null,
        filters:{
            query:"",
            city:"all",
            status:"all",
            minprice:"",
            maxprice:""
        }
    },

    reducers:{

        setFilter(state,action){
            state.filters = {...state.filters,...action.payload};
        },

        clearFilters(state){
            state.filters = {
                query:"",
                city:"all",
                status:"all",
                minprice:"",
                maxprice:""
            }
        }

    },

    extraReducers:(builder)=>{
        builder 
            .addCase(fetchProperties.pending,(state)=>{
                console.log("pending");
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProperties.fulfilled,(state,action)=>{
                console.log("fulfilled");
                state.loading = false;
                state.datas = action.payload;
            })
            .addCase(fetchProperties.rejected,(state,action)=>{
                console.log("rejected");
                state.error = action.error.message || "Fail to load properties data!";
            });
    }

});

export const {setFilter,clearFilters} = propertySlice.actions;
export default propertySlice.reducer;