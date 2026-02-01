import React,{ useEffect, useState } from "react";
import { useNavigate } from "react-router"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faSpinner,faTriangleExclamation,faStar,faTag,faArrowLeft,faBoxOpen, faTrash,faShoppingCart} from "@fortawesome/free-solid-svg-icons"
import banner4 from "./../assets/img/banner/bannercart.jpg";

const CartPage = ()=>{

    const Navigate = useNavigate();
    const [carts,setCarts] = useState([]);
    const [loading,setLoading] = useState(true);


    useEffect(()=>{

        const getcarts = JSON.parse(localStorage.getItem("cart")) || [];
        setCarts(getcarts);

    },[]);

    const removeHandler = (productid)=>{

        const updatecart = carts.filter(cart=> cart.id !== productid);
        setCarts(updatecart);
        localStorage.setItem("cart",JSON.stringify(updatecart));

    };
    
    const qtyChangeHandler = (id,delta)=>{

        const updatecart = carts.map(cart=>( cart.id === id ? {...cart,qty: Math.max(1,(cart.qty || 1) + delta) } : cart ));

        setCarts(updatecart);
        localStorage.setItem("cart",JSON.stringify(updatecart));
    };

    const clearHandler = (id)=>{
        setCarts([]);
        localStorage.removeItem("cart");
    };

    const total = carts.reduce((prev,next)=>prev + next.price * (next.qty || 1),0);

    // if(carts.length === 0){

    //     return(
    //         <div className="container text-center py-5">
    //             <h4>Your cart is empty</h4>
    //             <button type="button" className="btn btn-outline-secondary mb-4" onClick={()=>Navigate("/furnitures")}><FontAwesomeIcon icon={faArrowLeft} />Back To Furniture</button>
    //         </div>
    //     )

    // }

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
                    <h1 className="display-6">Furniture Collection</h1>
                    <p className="lead">Discover Modern, stylish , and comfortable furniture for your home</p>
                </div>
            </section> 

            {
                carts.length === 0 &&
                    <div className="container text-center py-5">
                        <h4>Your cart is empty</h4>
                        <button type="button" className="btn btn-outline-secondary mb-4" onClick={()=>Navigate("/furnitures")}><FontAwesomeIcon icon={faArrowLeft} />Back To Furniture</button>
                    </div>

            }

            <section className="container py-5">

                <button type="button" className="btn btn-outline-secondary mb-4" onClick={()=>Navigate(-1)}><FontAwesomeIcon icon={faArrowLeft} />Back</button>

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4><FontAwesomeIcon icon={faShoppingCart} className="me-2" />Your Cart</h4>
                    <button type="button" className="btn btn-danger btn-sm" onClick={clearHandler}>Clear Cart</button>
                </div>
                
                {/* products cards  */}
                <div className="row g-4">

                    {
                        carts.map(cart=>(
                            <div key={cart.id} className="col-lg-4 col-md-6 text-center">

                                <div className="card h-100 shadow-sm">
                                    <img src={cart.thumbnail || cart.images?.[0]} className="cart-img-top p-3" style={{height:"200px",objectFit:"contain"}} alt={cart.title} />

                                    <div className="card-body d-flex flex-column">
                                        <span className="cart-title">{cart.title}</span>
                                        <span className="text-muted">{cart.description?.substring(0,70)}...</span>
                                        
                                        <div className="d-flex justify-content-between align-items-center mt-3">
                                            <span className="fw-bold text-success">
                                                <FontAwesomeIcon icon={faTag} className="me-1" /> ${cart.price}
                                            </span>
                                            
                                            {/* Qty Control */}
                                            <div className="d-flex gap-2 mt-1">
                                                <button type="button" className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center" style={{width:"20px",height:"20px"}} onClick={()=>qtyChangeHandler(cart.id,-1)}> - </button>
                                                <small className="d-block fw-bold text-muted">Qty: {cart.qty}</small>
                                                <button type="button" className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center" style={{width:"20px",height:"20px"}} onClick={()=>qtyChangeHandler(cart.id,+1)}> + </button>
                                            </div>

                                            <button type="button" className="btn btn-sm btn-outline-danger ms-2" onClick={()=>removeHandler(cart.id)}><FontAwesomeIcon icon={faTrash} className="me-2"/>Delete</button>
                                        </div>

                                    </div>
                                </div>

                                

                        </div>
                        ))
                    }

                    

                </div>

                {/* Cart Total  */}
                <div className="bg-light rounded shadow-sm p-4 mt-5">
                    <h4>Total : <span className="text-success">${total.toFixed(2)}</span></h4>
                    <button type="button" className="btn btn-dark mt-3" onClick={()=>Navigate("/checkouts")} disabled={carts.length === 0}>Proceed to check out</button>   
                </div>

            </section>

        </main>
    )
}

export default CartPage;