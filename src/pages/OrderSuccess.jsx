import React,{ useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faSpinner,faTriangleExclamation,faStar,faTag,faArrowLeft,faBoxOpen, faTrash,faShoppingCart, faCheckCircle} from "@fortawesome/free-solid-svg-icons"
import banner4 from "./../assets/img/banner/banner4.jpg";

const OrderSuccess = ()=>{

    const Navigate = useNavigate();
    const {state} = useLocation();
    const orderdata = state?.orderData;


    useEffect(()=>{

        // console.log("State :" ,state);
        // console.log("Order Data :" ,state.orderData);
        console.log("Order Data :" ,orderdata);
        
    },[]);


    if(!orderdata){
        // if someone visit order-success route without data directly 
        return(
            <div className="container text-center py-5">
                <h2>No Order Found</h2>
                <button type="button" className="btn btn-dark mt-3" onClick={()=>Navigate('/')}>Go Home Page</button>
            </div>
        )
    }


    return(
        <main className="bg-light">
        
            {/* Start Banner */}
            <section className="text-center text-white d-flex justify-content-center align-items-center" style={{
                minHeight:"70vh",
                backgroundImage:`url(${banner4})`,
                backgroundSize:"cover",
                backgroundPosition:"center",
                backgroundRepeat:"no-repeat"
            }}>
                <div className="container bg-dark bg-opacity-50 rounded">
                    <h1 className="display-6">Order Success</h1>
                    <p className="lead">Discover Modern, stylish , and comfortable furniture for your home</p>
                </div>
            </section> 


            <section className="container text-center py-5">


                <FontAwesomeIcon icon={faCheckCircle} size="4x" className="mb-3 text-success" />
                <h2 className="fw-bold">Thank You</h2>
                <p className="lead">Your order has been placed successfully!</p>


                {/* Order Info  */}
                <div className="card shadow-sm p-4 my-3">

                    <h5>Order Summary</h5>
                    <ul className="list-group">

                        <li className="list-group-item d-flex justify-content-between">
                            <span>Order Id</span>
                            <strong>{orderdata.orderId}</strong>
                        </li>

                        <li className="list-group-item d-flex justify-content-between">
                            <span>Payment Type</span>
                            <strong>{orderdata.paymentmethod}</strong>
                        </li>

                        <li className="list-group-item d-flex justify-content-between">
                            <span>Grand Total Paid (inc. tax + deli)</span>
                            <strong>${orderdata.grandtotal.toFixed(2)}</strong>
                        </li>

                    </ul>

                </div>

                {/* Items List  */}
                <div className="card shadow-sm p-4 my-3">

                    <h5>Items Ordered</h5>
                    <ul className="list-group">
                            
                        {
                            orderdata.items.map((item,idx)=>(
                                <li key={idx} className="list-group-item d-flex justify-content-between">
                                    <span>{item.title} x {item.qty}</span>
                                    <strong>${(item.price * item.qty).toFixed(2)}</strong>
                                </li>
                            ))
                        }                   

                    </ul>

                </div>


                {/* Button  */}
                <div>
                    <button type="button" className="btn btn-outline-secondary" onClick={()=>Navigate("/furnitures")}>
                        <FontAwesomeIcon icon={faArrowLeft} className="me-2" />Continue Shopping</button>
                </div>

            </section>

        </main>
    )
}

export default OrderSuccess;