import React,{ useState,useEffect } from "react";
 
import building4 from "./../assets/img/etc/building4.png";
import { get } from "jquery";

const Advs = ()=>{

    const [advAni,setAdvAni] = useState({
        image:false,
        text:false
    });

    useEffect(()=>{

        const scrollHandler =()=>{

            const getscrollTop = document.documentElement.scrollTop;
            // console.log(getscrollTop);
            
            // method 1
            setAdvAni({
                image:getscrollTop >= 950,
                text:getscrollTop >= 950,
            })

            // method 2
            // if(getscrollTop >= 950){
            //     setAdvAni({
            //         image:true,
            //         text:true
            //     })
            // }else{
            //     setAdvAni({
            //         image:false,
            //         text:false
            //     })
            // }

        }   

        window.addEventListener("scroll",scrollHandler)

        return ()=> window.removeEventListener("scroll",scrollHandler);
    },[advAni])


    return(
        <>
        {/* Start Adv Section */}
        <section className="p-5 missions">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-5">
                        <img src={building4} className={`homeimgs advimages ${advAni.image ? "fromlefts" : ""}`} alt="building4" />
                    </div>
                    <div className={`col-lg-7 text-white text-center text-lg-end advtexts ${advAni.text ? "fromrights" : ""}`}>
                        <h1>What is Plannco & how we started our business in Myanmar</h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                    </div>
                </div>
            </div>
        </section>
    {/* End Adv Section */}
        </>
    )
}

export default Advs;