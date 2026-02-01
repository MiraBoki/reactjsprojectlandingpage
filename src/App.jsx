import React from 'react'
import { BrowserRouter as Router,Routes,Route,Link } from "react-router"

import Navbar from "./components/Navbar.jsx";
import Breadcrumb from "./hooks/Breadcrumb.jsx";
import Footer from "./components/Footer.jsx";

import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import PropertyPage from "./pages/PropertyPage.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import CustomerPage from "./pages/CustomerPage"

import FurniturePage from "./pages/FurniturePage"
import FurnitureDetailPage from "./pages/FurnitureDetailPage.jsx"
import CartPage from "./pages/CartPage"
import CheckoutPage from './pages/CheckoutPage.jsx';

import ContactPage from "./pages/ContactPage"
import OrderSuccess from './pages/OrderSuccess.jsx';

import BackToTop from "./components/BackToTop"

function App() {

  return(
    <div className='App'>

      <Navbar />

      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/abouts' element={<AboutPage />}/>
        <Route path='/properties' element={<PropertyPage />}/>
        <Route path='/services' element={<ServicePage />}/>
        <Route path='/customers' element={<CustomerPage />}/>
        
        <Route path='/furnitures' element={<FurniturePage />}/>
        <Route path='/furnitures/:id' element={<FurnitureDetailPage />}/>
        <Route path='/carts' element={<CartPage />}/>
        <Route path='/checkouts' element={<CheckoutPage />}/>
        <Route path='/order-success' element={<OrderSuccess />}/>

        <Route path='/contacts' element={<ContactPage />}/>
      </Routes>

      <Breadcrumb />
      <BackToTop />
      
      <Footer />

    </div>
  )
  
}

export default App