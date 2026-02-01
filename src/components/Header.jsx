import React from "react";

import Navbar from"./Navbar"

const Header = ()=>{
    return(
        <>
        {/* Start Header Section */}  
        <header>

            {/*  Start Banner */}

                <div class="text-light text-center text-md-end banners">
                    <h1 class="display-4 bannerheaders">Welcome to <span class="display-3 text-uppercase">Plannco</span> Home Decoration Co.,Ltd</h1>
                    <p class="lead bannerparagraphs">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>

            {/*  End Banner */}

        </header>
        {/*  End Header Section */}
        </>
    )
}

export default Header;