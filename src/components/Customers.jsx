import React from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import user1 from "./../assets/img/users/user1.jpg"
import user2 from "./../assets/img/users/user2.jpg"
import user3 from "./../assets/img/users/user3.jpg"

const Customers = ()=>{
    return(
        <>
        {/* Start Customers Section */}
        <section class="py-3 customers">
            <div class="container-fluid">

                {/* start title */}
                <div class="text-center">
                    <div class="col">
                        <h3 class="titles">What Customers Say?</h3>
                    </div>
                </div>
                {/* end title */}

                <div class="row">
                    <div class="col-md-6 mx-auto" >
                        
                        <div id="customercarousels" class="carousel slide" data-bs-ride="carousel">

                            <ol class="carousel-indicators">
                                <li class="active" data-bs-target="#customercarousels" data-bs-slide-to="0"></li>
                                <li  data-bs-target="#customercarousels" data-bs-slide-to="1"></li>
                                <li  data-bs-target="#customercarousels" data-bs-slide-to="2"></li>
                            </ol>

                            <div class="carousel-inner">

                                <div class="carousel-item text-center active">
                                    <img src={user1} class="rounded-circle" alt="user1" />
                                    <blockquote class="text-white">
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                                    </blockquote>
                                    <h5 class="text-light text-uppercase fw-bold mb-3">Ms.July</h5>
                                    <ul class="list-inline mb-5">
                                        
                                        {
                                            [...Array(5)].map((_,x)=>(
                                                <li key={x} class="list-inline-item">
                                                    <FontAwesomeIcon icon="fa-solid fa-star" className="text-warning"/>
                                                </li>
                                            ))
                                        }

                                    </ul>
                                </div>

                                <div class="carousel-item text-center">
                                    <img src={user2} class="rounded-circle" alt="user2" />
                                    <blockquote class="text-white">
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                                    </blockquote>
                                    <h5 class="text-light text-uppercase fw-bold mb-3">Mr.Anton</h5>
                                    <ul class="list-inline mb-5">
                                        {
                                            [...Array(5)].map((_,x)=>(
                                                <li key={x} class="list-inline-item">
                                                    <FontAwesomeIcon icon="fa-solid fa-star" className="text-warning"/>
                                                </li>
                                            ))
                                        }
                                    </ul>
                                </div>


                                <div class="carousel-item text-center">
                                    <img src={user3} class="rounded-circle" alt="user3" />
                                    <blockquote class="text-white">
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                                    </blockquote>
                                    <h5 class="text-light text-uppercase fw-bold mb-3">Ms.Yoon</h5>
                                    <ul class="list-inline mb-5">
                                        {
                                            [...Array(5)].map((_,x)=>(
                                                <li key={x} class="list-inline-item">
                                                    <FontAwesomeIcon icon="fa-solid fa-star" className="text-warning"/>
                                                </li>
                                            ))
                                        }
                                    </ul>
                                </div>

                            </div>


                        </div>


                    </div>
                </div>



            </div>
        </section>
        {/* End Customers Section  */}
        </>
    )
}

export default Customers;