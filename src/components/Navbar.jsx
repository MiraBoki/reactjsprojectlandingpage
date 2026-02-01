import React,{ useState,useEffect } from "react";
import { Link } from "react-router";
import favicon from "../assets/img/fav/favicon.png"

const Navbar = ()=>{

    const [scrolled,setScrolled] = useState(false);

    useEffect(()=>{

        const scrollHandler =()=>{

            const scrollY = window.scrollY || document.documentElement.scrollTop;
            // console.log(scrollY);
            
            setScrolled(scrollY >= 200);

        }
        
        window.addEventListener("scroll",scrollHandler);

        // clear eventlistener
        return ()=> window.removeEventListener("scroll",scrollHandler);

    },[scrolled]);

    return(
        <div>
            <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? "navmenus" : ""}`}>

                <Link to="/" className="navbar-brand text-light mx-3">
                    <img src={favicon} width="70px" alt="favicon" />
                    <span className="text-uppercase h2 fw-bold mx-2">Plannco <span className="h3">HOME DECORATION</span></span>
                </Link>


                <button type="button" className="navbar-toggler navbuttons" data-bs-toggle="collapse" data-bs-target="#nav" >
                    <div className="bg-light lines1"></div>
                    <div className="bg-light lines2"></div>
                    <div className="bg-light lines3"></div>
                </button>


                <div id="nav" className="navbar-collapse collapse justify-content-end text-uppercase fw-bold">
                    <ul className="navbar-nav">
                        <li className="nav-item"><Link to="/" className="nav-link mx-2 menuitems">Home</Link></li>
                        <li className="nav-item"><Link to="/abouts" className="nav-link mx-2 menuitems">About Us</Link></li>
                        <li className="nav-item"><Link to="/properties" className="nav-link mx-2 menuitems">Properties</Link></li>
                        <li className="nav-item"><Link to="/services" className="nav-link mx-2 menuitems">Services</Link></li>
                        <li className="nav-item"><Link to="/customers" className="nav-link mx-2 menuitems">Customer</Link></li>
                        <li className="nav-item"><Link to="/furnitures" className="nav-link mx-2 menuitems">Furniture</Link></li>
                        <li className="nav-item"><Link to="/contacts" className="nav-link mx-2 menuitems">Contact</Link></li>
                    </ul>
                </div>

            </nav>
        </div>
    )
}

export default Navbar;