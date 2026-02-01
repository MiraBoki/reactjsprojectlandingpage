import React from "react";

import Header from "../components/Header.jsx";
import AboutUs from "../components/AboutUs"
import Properties from "../components/Properties.jsx";
import Advs from "../components/Advs.jsx";
import Services from "../components/Services.jsx";
import Clients from "../components/Clients.jsx";
import Customers from "../components/Customers"
import Quotes from "../components/Quotes.jsx"
import Furniture from "../components/Furniture.jsx";
import Contact from "../components/Contact"


const HomePage = ()=>{
    return(
        <>
            <Header/>
            <AboutUs/>
            <Properties/>
            <Advs/>
            <Services/>

            <Clients />

            <Customers/>
            <Quotes/>
            <Furniture/>

            <Contact/>
        </>
    )
}

export default HomePage;