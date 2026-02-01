import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import axios from 'axios'

const BASEURL = `http://localhost:5000/api/todos`;

// Thunk to fetch all todos

export const fetchtodos = createAsyncThunk('todos/fetchtodos',async(obj,{rejectWithValue})=>{

    try{

        const response = await axios.get(BASEURL);
        console.log(response.data);
        return response.data;

    }catch(err){
        return rejectWithValue("Something went wrong in fetch todos ", err)
    }

});

// Add new todo
export const addtodo = createAsyncThunk('todos/addtodo',async(title,{rejectWithValue})=>{

    try{

        const response = await axios.post(BASEURL,{title});
        console.log(title); // {title: 'have to code'}
        // console.log(response);
        console.log(response.data);
        
        return response.data;

    }catch(err){
        return rejectWithValue("Something went wrong in add todos ", err)
    }

});


// Update todo
export const updatetodo = createAsyncThunk('todos/updatetodo',async(obj,{rejectWithValue})=>{

    try{

        const response = await axios.put(`${BASEURL}/${obj.id}`,obj);
        console.log(obj);
        console.log(response.data);
    
        return response.data;

    }catch(err){
        return rejectWithValue("Something went wrong in update todo ", err)
    }

});


export const deletetodo = createAsyncThunk('todos/deletetodo',async(id,{rejectWithValue})=>{

    try{

        await axios.delete(`${BASEURL}/${id}`);
        console.log(id);
        
        return id;

    }catch(err){
        return rejectWithValue("Something went wrong in delete todo ", err)
    }

});


export const todoSlice = createSlice({
    name:"todos",

    initialState:{
        todos:[],
        loading:false,
        error:null
    },


    extraReducers:(builder)=>{
        builder
            .addCase(fetchtodos.pending,(state)=>{
                console.log("pending");
                
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchtodos.fulfilled,(state,action)=>{
                console.log("fulfilled");
                
                state.loading = false;
                state.error = null;
                state.todos = action.payload;
            })
            .addCase(fetchtodos.rejected,(state,action)=>{
                console.log("rejected");
                
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(addtodo.fulfilled,(state,action)=>{
                console.log("todo fulfilled");
                state.todos.push(action.payload);
            })
            .addCase(updatetodo.fulfilled,(state,action)=>{
                state.loading = false;
                state.error = null;

                const index = state.todos.findIndex(todo=> todo.id === action.payload.id);
                if(index !== -1) state.todos[index] = action.payload                
            })
            .addCase(deletetodo.fulfilled,(state,action)=>{
                console.log("todo removed");
                state.todos = state.todos.filter(todo=> todo.id !== action.payload);
            })
    }
})


export default todoSlice.reducer;
