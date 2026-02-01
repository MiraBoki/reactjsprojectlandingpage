import React,{ useEffect, useState } from "react";
import {useDispatch, useSelector} from "react-redux";
import {fetchClientsays} from "../store/clientsaySlice"
import {submitContactForm,resetFormState} from "../store/contactFormSlice";


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import banner4 from "./../assets/img/banner/bannercontact.jpg";

const ContactPage = ()=>{

    const {loading:clientsayLoading,error:clientsayError,datas} = useSelector(state=>state.clientsays)
    const {loading:formLoading,error:FormError,successMessage} = useSelector(state=>state.contactsforms)
    const dispatch = useDispatch();

    const [formData,setFormData] = useState({
        name:'',
        email:'',
        message:''
    }) 

    const changeHandler = (e)=>{

        setFormData({...formData,[e.target.name]:[e.target.value]})

    }

    const submitHandler = (e)=>{
        e.preventDefault();

        dispatch(submitContactForm(formData));
        
    }


    useEffect(()=>{

        dispatch(fetchClientsays());

        if(successMessage){
            setFormData({
                name:'',
                email:'',
                message:''
            });
            setTimeout(()=>dispatch(resetFormState()),5000);
        }

    },[successMessage,dispatch])

    return(
        <main className="bg-dark text-light">

            {/* Start Banner */}
            <section className="text-center d-flex justify-content-center align-items-center" style={{
                minHeight:"70vh",
                backgroundImage:`url(${banner4})`,
                backgroundSize:"cover",
                backgroundPosition:"center",
                backgroundRepeat:"no-repeat"
            }}>
                <div className="container bg-dark bg-opacity-50 rounded">
                    <h1 className="display-6">Let's Connect</h1>
                    <p className="lead">Have question ? Our team is here to help !</p>
                </div>
            </section> 

            <section className="bg-black text-light py-5">

                <div className="container">

                    <div className="text-center mb-5">
                        <h3 className="fw-bold mb-4">What Our Clients Say ?</h3>
                        <p className="lead">Trusted by thousand of customers worldwide</p>
                    </div>

                    { clientsayLoading && <p className="text-center text-light">Loading...</p> }
                    { clientsayError && <p className="text-center text-danger">Error : {clientsayError}</p> }

                    <div className="row g-4">

                        {
                            datas.map((data,idx)=>(
                                <div key={idx} className="col-lg-4">
                                    <div className="card h-100 bg-dark border-light border-1 rounded-3">
                                        <div className="card-body p-4">

                                            <div className="d-flex align-items-center mb-4">
                                                <img src={`https://randomuser.me/api/portraits/${data.gender === "male" ? "men" : "women"}/${data.avaterId}.jpg`} className="rounded-circle me-3" width="60" height="60" alt={data.name} />
                                                <div>
                                                    <h5 className="text-light mb-0">{data.name}</h5>
                                                    <p className="text-light mb-0">{data.role}</p>
                                                </div>
                                            </div>
                                            <p className="card-text text-light">"{data.feedback}"</p>
                                            <div className="text-warning">
                                                
                                                {
                                                    Array.from({length:Math.floor(data.rating)},(_,idx)=>(
                                                        <FontAwesomeIcon key={idx} icon="fa-solid fa-star" />
                                                    ))
                                                }

                                                {
                                                    data.rating % 1 !== 0 && <FontAwesomeIcon key={idx} icon="fa-solid fa-star-half" />
                                                }

                                            </div>

                                        </div>
                                    </div>
                                </div>
                            ))
                        }

                        

                    </div>            
        
                </div>

            </section>

            <section className="bg-light text-dark py-5">
                <div className="container">

                    <h3 className="text-center mb-5">Send Us A Message</h3>

                    <div className="row justify-content-center">
                       
                        <div className="col-md-8">
                            <form onSubmit={submitHandler}>
                                <div className="row">

                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="name" className="form-label">Your Name</label>
                                        <input type="text" name="name" id="name" className="form-control form-control-sm" value={formData.name} onChange={changeHandler} placeholder="Enter your name" autoFocus required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="email" className="form-label">Your Email</label>
                                        <input type="email" name="email" id="email" className="form-control form-control-sm" value={formData.email} onChange={changeHandler} placeholder="Enter your email" required />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="message" className="form-label">Your Message</label>
                                        <textarea name="message" id="message" className="form-control form-control-sm" rows="5" value={formData.message} onChange={changeHandler} placeholder="Write your Message" required ></textarea>
                                    </div>

                                    { formLoading && <p className="text-primary">Sending...</p> }
                                    { FormError && <p className="text-danger">Error : {FormError}</p> }
                                    { successMessage && <p className="text-success">{successMessage.message}</p> }

                                    <div className="text-end">
                                        <button type="submit" className="btn btn-primary px-4">Submit</button>
                                    </div>

                                </div>
                            </form>
                        </div>
                           
                    </div>

                </div>
            </section>

            <section>
                <div className="container-fluid p-0">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6126.113812732367!2d137.92313434435724!3d35.58285964706714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601c8ffe748104b5%3A0x28fee3d4f0775f9a!2z44Om44OL44OX44Oq44Oz44OI!5e0!3m2!1sen!2smm!4v1757450938143!5m2!1sen!2smm"
                        width="100%" height="300" 
                        style={{border:0}} allowFullscreen="" 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade">  
                    </iframe>
                </div>
            </section>

        </main>
    )
}
 
export default ContactPage;