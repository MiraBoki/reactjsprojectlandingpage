import React,{ useEffect, useState } from "react";
import { useNavigate } from "react-router"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faSpinner,faTriangleExclamation,faStar,faTag,faArrowLeft,faBoxOpen ,faTrash,faShoppingCart, faTruck, faCreditCard, faMoneyBill, faTimes} from "@fortawesome/free-solid-svg-icons"
import banner4 from "./../assets/img/banner/bannercheckout.jpg";

import { ToastContainer, toast } from 'react-toastify';
import { Elements,CardElement, useStripe , useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import axios from "axios";

const stripePromise = loadStripe('pk_test_51SIy93PQwjvynJQDQEYetqtpaCqspQ5Zsj1P0NLCtNwahojcBkWIuJQMwl8G4czWH1KYX5TdQijC00PqC5Pe4ygK008f877Xgl');

const CheckoutPage = ()=>{

    const Navigate = useNavigate();
    const [carts,setCarts] = useState([]);
    const [form,setForm] = useState({
        fullname:"",
        email:"",
        phone:"",
        address:"",
        city:"",
        zip:"",
        country:""
    });

    const [payment,setPayment] = useState();
    const [bankSlip,setBankSlip] = useState(null);
    const [slipPreview,setSlipPreview] = useState(null);


    useEffect(()=>{

        const getcarts = JSON.parse(localStorage.getItem("cart")) || [];
        setCarts(getcarts);

    },[]);

    const subtotal = carts.reduce((sum,cart)=> sum + (cart.price * cart.qty) ,0);
    const shipping = +subtotal < 300 ? 10 : 0;
    const tax = +(subtotal * 0.1).toFixed(2);
    const grandtotal = subtotal + shipping + tax; 

    const changeHandler = (e)=>{

        setForm({...form,[e.target.name]:e.target.value})

    };

    const qtyChangeHandler = (id,delta)=>{

        const updatecart = carts.map(cart=>( cart.id === id ? {...cart,qty: Math.max(1,(cart.qty || 1) + delta) } : cart ));

        setCarts(updatecart);
        localStorage.setItem("cart",JSON.stringify(updatecart));
    };

    const removeHandler = (productid)=>{

        const updatecart = carts.filter(cart=> cart.id !== productid);
        setCarts(updatecart);
        localStorage.setItem("cart",JSON.stringify(updatecart));

    };

    const placeorderHandler = async()=>{

        if(carts.length === 0){
            toast.error("Your cart is empty!")
            return;
        }


        if(!form.fullname || !form.email || !form.phone || !form.address){
            // console.error("No Form data");    

            toast.error("Please fill in all required info !");

            return;
        }

        const orderData = {
            orderId:"ORD-"+Date.now(),
            items:carts,
            subtotal,
            shipping,
            tax,
            grandtotal,
            paymentmethod:payment
        }

        if(payment === "card"){

            // redirect to payment gateway
            toast.info("Proceed with card payment below...");

        }else if(payment === "bank"){

           if(!bankSlip){
                toast.error("Please upload your bank transfer slip...");
                return;
           }

           const formData = new FormData();
           formData.append("fullname",form.fullname);
           formData.append("email",form.email);
           formData.append("phone",form.phone);
           formData.append("address",form.address);
           formData.append("city",form.city);
           formData.append("zip",form.zip);
           formData.append("country",form.country);
           formData.append("grandtotal",grandtotal);
           formData.append("bankslip",bankSlip); // *** this name "bankslip" should match server side

           try{

                const res = await axios.post(`https://reactjsexpressbackendserver.onrender.com/api/payments/bank`,formData,{
                    headers:{"Content-Type":"multipart/form-data"}
                });

                toast.success(`Bank slip uploaded successfully!`);
                
                localStorage.removeItem("cart");
                setCarts([]);

                Navigate("/order-success",{state:{orderData}});
                
           }catch(err){
                toast.error(`Upload Failed ! Please Try Again !`);
                console.error(err);
           }
            

        }else if(payment === "cod"){
            toast.success(`Order Placed Successfully with Cash on Delivery!`);
            localStorage.removeItem("cart");
            setCarts([]);
            
            // Navigate to order success page with orderData
            Navigate("/order-success",{state:{orderData}});
        }else{
            toast.error("Select a payment method...");
            return;
        }
        
        // localStorage.removeItem("cart");
        // toast.success(`Order Placed Successfully ! Total Amount ${grandtotal.toFixed(2)} | Payment : ${payment}`);

        // setTimeout(() => {
        //     Navigate("/");
        // },4000); // redirect to index after 4s
    };

    const bankslipHandler= (e)=>{

        const file = e.target.files[0];
        // console.log(file);

        if(file){
            setBankSlip(file);
            setSlipPreview(URL.createObjectURL(file));
        }

    }

    
    // Stripe Card Form Component
    const StripePaymentForm = ({gdtotal,onSuccess})=>{

        const stripe = useStripe();
        const elements = useElements();
        const [loading,setLoading] = useState(false);
        
        if(!stripe || !elements) return;

        const submitHandler = async (e)=>{

            e.preventDefault();
            setLoading(true); // start loading

            try{

                // const { data } = await axios.post("http://localhost:5000/create-payment-intent",{
                //     amount:gdtotal
                // });

                const { data } = await axios.post("https://reactjsexpressbackendserver.onrender.com/create-payment-intent",{
                    amount:gdtotal
                });

                const result = await stripe.confirmCardPayment(data.clientSecret,{
                    payment_method:{
                        card: elements.getElement(CardElement)
                    }
                });

                console.log(result);

                if(result.error){
                    toast.error(result.error.message);
                }else if(result.paymentIntent.status === "succeeded"){
                    toast.success("Payment Successfully!")
                    onSuccess();
                }

            }catch(err){
                toast.error(`Payment failed . Please try again!`);
                console.log(err);
            }finally{
                setLoading(false); // stop loading
            }

        }

        return(
            <form onSubmit={submitHandler} className="mt-3">

                <CardElement className="form-control border p-3 mb-3"/>
                <button type="submit" className="w-100 btn btn-success d-flex justify-content-center align-items-center" disabled={loading}>
                    { loading ? (<><div className="spinner-border spinner-border-sm me-2"></div> Processing...</>) : (<> Pay ${grandtotal.toFixed(2)} </>) }
                </button>
            </form>
        )

    }

    return(
        <main className="bg-light">
        
            <ToastContainer />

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
                    <h4><FontAwesomeIcon icon={faShoppingCart} className="me-2" />Checkout</h4>
                </div>
                
                <div className="row">

                    <div className="col-md-7">

                        {/* shipping form  */}
                        <div className="card shadow-sm mb-4">
                            
                            <div className="card-body">
                                <h5 className="mb-3">
                                    <FontAwesomeIcon icon={faTruck} className="me-2" />Shipping Information
                                </h5>
                                <form>
                                    <div className="row g-3">
                                        
                                        <div className="col-md-6">
                                            <label htmlFor="fullname" className="form-label">Full Name *</label>
                                            <input type="text" name="fullname" id="fullname" className="form-control" value={form.fullname} onChange={changeHandler} required />
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="email" className="form-label">Email *</label>
                                            <input type="email" name="email" id="email" className="form-control" value={form.email} onChange={changeHandler}  required />
                                        </div>

                                        <div className="col-md-6">
                                            <label htmlFor="phone" className="form-label">Phone *</label>
                                            <input type="text" name="phone" id="phone" className="form-control" value={form.phone} onChange={changeHandler}  required />
                                        </div>
                                        
                                        <div className="col-md-12">
                                            <label htmlFor="address" className="form-label">Address *</label>
                                            <input type="text" name="address" id="address" className="form-control" value={form.address} onChange={changeHandler} />
                                        </div>

                                        <div className="col-md-4">
                                            <label htmlFor="city" className="form-label">City *</label>
                                            <input type="text" name="city" id="city" className="form-control" value={form.city} onChange={changeHandler}  />
                                        </div>

                                        <div className="col-md-4">
                                            <label htmlFor="zip" className="form-label">Zip Code *</label>
                                            <input type="text" name="zip" id="zip" className="form-control" value={form.zip} onChange={changeHandler}  />
                                        </div>

                                        <div className="col-md-4">
                                            <label htmlFor="country" className="form-label">Country *</label>
                                            <input type="text" name="country" id="country" className="form-control" value={form.country} onChange={changeHandler}  />
                                        </div>

                                    </div>
                                </form>
                            </div>



                        </div>

                        {/* payment method  */}
                        <div className="card shadow-sm mb-4">
                            
                            <div className="card-body">
                                <h5><FontAwesomeIcon icon={faCreditCard} className="me-2" />Payment Method</h5>
                                
                                {/* Radio buttons  */}

                                {
                                    ["card","bank","cod"].map(method=>(
                                        <div key={method} className="form-check">

                                            <input type="radio" name="payment" id={`${method}-payment`} className="form-check-input" value={`${method}`} onChange={(e)=>setPayment(e.target.value)} />
                                            <label htmlFor={`${method}-payment`} className="form-check-label">{ 

                                                method === "card" ? "Credit / Debit Card" : method === "bank" ? "Bank Transfer" : "Cash On Delivery"

                                            }</label>

                                        </div>
                                    ))
                                }

                                

                                {/* show / hide Stripe form  */}

                                {payment === "card" && (
                                    <Elements stripe={stripePromise}>
                                        <StripePaymentForm gdtotal={grandtotal} onSuccess={
                                            ()=>{

                                                const orderData = {
                                                    orderId:"ORD-"+Date.now(),
                                                    items:carts,
                                                    subtotal,
                                                    shipping,
                                                    tax,
                                                    grandtotal,
                                                    paymentmethod:payment
                                                }

                                                localStorage.removeItem("cart");
                                                setCarts([]);
                                                
                                                // Navigate to order success page with orderData
                                                Navigate("/order-success",{state:{orderData}});
                                              
                                            }
                                        } />
                                    </Elements>
                                )}

                                
                                {/* <div className="form-check">

                                    <input type="radio" name="payment" id="bt" className="form-check-input" value="bank" onChange={(e)=>setPayment(e.target.value)} />
                                    <label htmlFor="bt" className="form-check-label">Bank Transfer</label>

                                </div> */}

                                {/* show / hide bank transfer form  */}

                                {payment === "bank" && (
                                    <div className="bg-light border rounded p-3">
                                    
                                        <h6>Bank Transfer Instructions</h6>
                                        <p className="text-muted mb-2">Please transfer the total amount to our bank accout : </p>
                                        <ul>
                                            <li><strong>Bank : </strong>KBZ Pay</li>
                                            <li><strong>Kpay Name : </strong>DataLand Co.,Ltd</li>
                                            <li><strong>Kpay No : </strong>09121314</li>
                                        </ul>

                                        <hr />

                                        <label className="form-label fw-bold">Upload Payment Slip*</label>
                                        <input type="file" className="form-control mb-3" onChange={bankslipHandler} accpet="image/*,application/pdf" />

                                        { slipPreview && (
                                            <div>
                                                <p className="mb-1">Preview : </p>
                                                <img src={slipPreview} className="img-fluid rounded border" style={{maxHeight:"250px",objectFit:"contain"}} alt="bank slip preview" />
                                            </div>
                                        )}

                                    </div>
                                )}

                                {/* <div className="form-check">

                                    <input type="radio" name="payment" id="cod" className="form-check-input" value="cod" onChange={(e)=>setPayment(e.target.value)} />
                                    <label htmlFor="cod" className="form-check-label">Cash on Delivery</label>

                                </div> */}

                            </div>

                        </div>

                    </div>

                    <div className="col-md-5">

                        <div className="card shadow-sm mb-4">

                            <div className="card-body">
                                <h5 className="mb-3">Order Summary</h5>
                                <ul className="list-group mb-3">
                                    
                                    {
                                        carts.map((cart,idx)=>(

                                            <li key={cart.id} className="list-group-item d-flex justify-content-between align-items-center">
                                                <div>
                                                    <strong><span className="me-2">{idx+1}.</span>{cart.title}</strong>

                                                    {/* Qty Control */}
                                                    <div className="d-flex gap-2 mt-1">
                                                        <button type="button" className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center" style={{width:"20px",height:"20px"}} onClick={()=>qtyChangeHandler(cart.id,-1)}> - </button>
                                                        <small className="d-block fw-bold text-muted">Qty: {cart.qty}</small>
                                                        <button type="button" className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center" style={{width:"20px",height:"20px"}} onClick={()=>qtyChangeHandler(cart.id,+1)}> + </button>
                                                    </div>

                                                </div>
                                                <span>$ {(cart.price * cart.qty).toFixed(2)}<button type="button" className="btn btn-link" onClick={()=>removeHandler(cart.id)}><FontAwesomeIcon icon={faTimes}/></button></span>
                                            </li>

                                        ))
                                    }

                                    

                                    <li className="list-group-item d-flex justify-content-between align-items-center">
                                        <strong>SubTotal</strong>
                                        <span>$ {subtotal.toFixed(2)}</span>
                                    </li>

                                    <li className="list-group-item d-flex justify-content-between align-items-center">
                                        <strong>Shipping</strong>
                                        <span>{shipping === 0 ? "Free" : `$ ${shipping.toFixed(2)}`}</span>
                                    </li>

                                    <li className="list-group-item d-flex justify-content-between align-items-center">
                                        <strong>Tax (10%)</strong>
                                        <span>$ {tax.toFixed(2)}</span>
                                    </li>

                                    <li className="list-group-item d-flex justify-content-between align-items-center">
                                        <strong>Grand Total</strong>
                                        <span>$ {grandtotal.toFixed(2)}</span>
                                    </li>
                                </ul>

                                
                                {/* button hide when "card" selected  */}
                                {
                                    payment !== "card" && (
                                        <button type="button" className="btn btn-dark w-100" onClick={placeorderHandler}>
                                            <FontAwesomeIcon icon={faMoneyBill} className="me-2"/>
                                            {
                                                payment === "bank" ? "Pay with Bank" : payment === "cod" ? "Place Order" : "Select Payment Method"
                                            }
                                        </button>
                                    )
                                }


                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    )
}

export default CheckoutPage;