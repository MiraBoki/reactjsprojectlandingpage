import {configureStore} from "@reduxjs/toolkit"
import clientsayReducer from "./clientsaySlice.js"
import contactformReducer from "./contactFormSlice.js"
import furnitureReducer from "./furnitureSlice.js"
import customerReducer from "./customerSlice.js"
import propertyReducer from "./propertySlice.js"
import serviceReducer from "./serviceSlice.js"


export default configureStore({
    reducer:{
        clientsays:clientsayReducer,
        contactsforms:contactformReducer,
        furnitures:furnitureReducer,
        customers:customerReducer,
        properties:propertyReducer,
        services:serviceReducer
    }
});
