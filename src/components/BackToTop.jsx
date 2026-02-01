import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useState } from "react";

const BackToTop = ()=>{

    const [visible,setVisible] = useState(false);

    useEffect(()=>{

        const toggleVisible = ()=>{
            setVisible(window.scrollY > 300);
        }

        window.addEventListener("scroll",toggleVisible);
        return ()=> window.removeEventListener("scroll",toggleVisible);

    },[]);

    const scrollTop =()=>{
        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
    };

    // if(!visible) return ;

    return(
        <div className="fixed-bottom" hidden={!visible}>
            <a className="btn-backtotops" onClick={scrollTop}><FontAwesomeIcon icon={faArrowUp} /></a>
        </div>
    )
}

export default BackToTop;