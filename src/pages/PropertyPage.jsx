import React,{ useEffect, useState , useMemo} from "react";
import {useDispatch, useSelector} from "react-redux";
import {fetchProperties,setFilter,clearFilters} from "../store/propertySlice"
import { Link } from "react-router"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faSpinner,faTriangleExclamation,faTag, faSearch, faTimes, faStar, faCircleCheck, faHeart, faMapMarkedAlt, faMapMarkerAlt, faBed, faBath, faRulerCombined} from "@fortawesome/free-solid-svg-icons"
import banner4 from "./../assets/img/banner/banner4.jpg";

const PAGESIZE = 8;

const PropertyPage = ()=>{

    const {loading,error,datas,filters} = useSelector(state=>state.properties);

    const [query,setQuery] = useState("");
    const [page,setPage] = useState(1);

    const dispatch = useDispatch();

    useEffect(()=>{
        
        dispatch(fetchProperties({limit:60}));

    },[dispatch])

    // Method 1
    // const cities = ["all","Tokyo","Kyoto","Yokohama","Osaka","Nara","Yangon"];
    // const statuses = ["all","For Sale","For Rent","Sold Out"]

    // Method 2
    const cities = ["all",...Array.from(new Set(datas.map((data)=>data.city)))];
    const statuses = ["all",...Array.from(new Set(datas.map((data)=>data.status)))]

    const formatUSD = (price)=>(
        new Intl.NumberFormat("en-US",{
            style:"currency",
            currency:"USD" // USD usd MMK mmk THB thb
        }).format(price || 0)
    );
 

    const filtered = useMemo(()=>{

        const getqtext = filters.query.trim().toLowerCase();
        const getminprice = filters.minprice ? parseFloat(filters.minprice) : null; // ** null cuz we don't want string 
        const getmaxprice = filters.maxprice ? parseFloat(filters.maxprice) : null;

        // console.log(!getqtext); // true if getqtext is empty
        // console.log(getqtext);
        // console.log(!getqtext);
        
        const numbers = [1,2,2,3,3,4];
        // const uniquenums = new Set(numbers);
        // console.log(uniquenums); // Set(4) {1,2,3,4}
        // console.log(...uniquenums); // 1, 2, 3, 4
        // console.log([...uniquenums]); // (4) [1,2,3,4]
        
        // const uniquenums = new Set(numbers).size;
        // console.log(uniquenums); // 4
        

        return datas.filter((data)=>{

            const matchesQuery = !getqtext || data.title.toLowerCase().includes(getqtext) || data.city.toLowerCase().includes(getqtext) || data.description.toLowerCase().includes(getqtext)
            const matchesCity = filters.city === "all" || data.city === filters.city;
            const matchesStatus = filters.status === "all" || data.status === filters.status;
            const matchesMin = getminprice === null || data.price >= getminprice;
            const matchesMax = getmaxprice === null || data.price <= getmaxprice;
 
            return matchesQuery && matchesCity && matchesStatus && matchesMin && matchesMax;
        });
    },[datas,filters]);

    const onChangeHandler = (e)=>{
        dispatch(setFilter({
            [e.target.name]:e.target.value
        }))
    }

    const totalPages = Math.max(1,Math.ceil(filtered.length/PAGESIZE)); // atleast 1 page
    const pageItems =  filtered.slice((page-1)  * PAGESIZE,page * PAGESIZE);
    // console.log(pageItems);
    
    // [a,b,c,d,e,f,g,h,i,j,k,l]    // page 1
    //  0 1 2 3 4 5 6 7 8 9 10 11

    // page 1 = 0 to 5      a to f
    // page 2 = 6 to 11     g to l

    // slice(0,6)   = 0,1,2,3,4,5
    // slice(6,12)  = 6,7,8,9,10,11

    // 1-1 * 6 , 1 * 6
    // 0       , 6

    // 2-1 * 6 , 2 * 6
    // 6       , 12

    useEffect(()=>{
        
        // console.log(datas);
        // const result = [...Array(5)]
        // console.log(result); // [undefined, undefined, undefined, undefined, undefined]
        // console.log(result.length);
        
        if(page > totalPages) setPage(1)

    },[page,totalPages])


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
                <div className="container bg-dark bg-opacity-50 rounded py-5">
                    <h1 className="display-6">Find Your Next Home</h1>
                    <p className="lead">Real Feedback from Real People. We're proud to earn their Trust.</p>
                    
                    {/* search box  */}
                    <div className="mx-auto mt-3" style={{maxWidth:880}}>
                        <div className="row g-2">

                            <div className="col-md-5">
                                <input type="text" name="query" className="form-control form-control-lg" placeholder="Search Customers by title, city , description..." value={filters.query} onChange={onChangeHandler} />
                            </div>

                            <div className="col-md-2">
                                <select name="city" className="form-select form-select-lg" value={filters.city} onChange={onChangeHandler}>
                                    {
                                        cities.map((city,idx)=>(
                                            <option key={idx} value={city}>{city === "all" ? "All Cities" : city}</option>
                                        ))
                                    }
                     
                                </select>
                            </div>

                            <div className="col-md-2">
                                <select name="status" className="form-select form-select-lg" value={filters.status} onChange={onChangeHandler}>
                                    {
                                        statuses.map((status,idx)=>(
                                            <option key={idx} value={status}>{status === "all" ? "All Statuses" : status}</option>
                                        ))
                                    }
                                </select>
                            </div>

                            <div className="col-md-3 d-flex gap-2">
                                <input type="number" name="minprice" className="form-control form-control-lg" min="0" placeholder="Min $" value={filters.minprice} onChange={onChangeHandler} />
                                <input type="number" name="maxprice" className="form-control form-control-lg" max="0" placeholder="Max $" value={filters.maxprice} onChange={onChangeHandler} />
                            </div>

                            <div className="text-end mt-2">
                                <button className="btn btn-sm btn-outline-light" onClick={()=>dispatch(clearFilters())}>Reset Filters</button>
                            </div>

                        </div>
                    </div>

                </div>
            </section> 

            <section className="container py-5">

                {/* loading  */}
                    {/* { loading && <p className="text-center text-light">Loading...<FontAwesomeIcon icon="fa-solid fa-spinner" spin/></p> } */}
                    { loading && (
                        <div className="text-center text-light">
                            <FontAwesomeIcon icon={faSpinner} spin className="text-warning"/>
                            <p className="mt-2">Loading Customers...</p> 
                        </div>   
                    )}
                {/* error  */}
                    { error && (
                        <div className="alert alert-danger text-center">
                            <FontAwesomeIcon icon={faTriangleExclamation} className="text-warning" />
                            {error}
                        </div>   
                    )}

                    {
                        !loading && !error && (
                            <>
                                
                                {/* status cards  */}
                                <div className="row g-3 mb-3">

                                    <div className="col-md-4">
                                        <div className="h-100 text-center bg-secondary p-3">
                                            <h6 className="opacity-75 mb-1">Matched Houses</h6>
                                            <div className="display-6 fw-bold">{filtered.length}</div>
                                        </div>
                                    </div>

                                    <div className="col-md-4">
                                        <div className="h-100 text-center bg-secondary p-3">
                                            <h6 className="opacity-75 mb-1">Avg. Rating</h6>
                                            <div className="display-6 fw-bold">{filtered.length ? (filtered.reduce((start,end)=>start+end.rating,0)/ filtered.length).toFixed(1) : 0}<FontAwesomeIcon icon={faStar} className="text-warning ms-1" /></div>
                                        </div>
                                    </div>

                                    <div className="col-md-4">
                                        <div className="h-100 text-center bg-secondary p-3">
                                            <h6 className="opacity-75 mb-1">Cities Covered</h6>
                                            <div className="display-6 fw-bold"><FontAwesomeIcon icon={faCircleCheck} className="text-info me-1" />{new Set(filtered.map((filtercity)=> filtercity.city)).size}</div>
                                        </div>
                                    </div>

                                </div>

                                {/*  cards  */}
                                <div className="row g-4">

                                    {
                                        pageItems.map((pageItem)=>(
                                            <div className="col-md-3 col-sm-6" key={pageItem.id}>
                                                <div className="card h-100 border-0">

                                                    <div className="position-relative">
                                                        <img src={pageItem.thumbnail} className="card-img-top" height="150" style={{objectFit:"cover"}} alt={pageItem.name} />                                       
                                                        <span className={`badge 
                                                            ${pageItem.status === "For Sale" ? "bg-success" : pageItem.status === "For Rent" ? "bg-info" : "bg-danger"} 
                                                            position-absolute top-0 start-0 m-2`}>{pageItem.status}</span>
                                                        <span className="badge bg-dark position-absolute bottom-0 end-0 m-2">{formatUSD(pageItem.price)}</span>
                                                    </div>

                                                    <div className="card-body">

                                                        <h6 className="text-dark mb-0">{pageItem.title}</h6>
                                                        <div>
                                                            <small className="text-muted mb-2">
                                                                <FontAwesomeIcon icon={faMapMarkerAlt} className="me-1"/>
                                                                {pageItem.city} 
                                                            </small>
                                                        </div>
                        
                                                        <div className="d-flex gap-3 small text-muted">
                                                            <span><FontAwesomeIcon icon={faBed} className="me-1"/>{pageItem.beds} bd</span>
                                                            <span><FontAwesomeIcon icon={faBath} className="me-1"/>{pageItem.baths} ba</span>
                                                            <span><FontAwesomeIcon icon={faRulerCombined} className="me-1"/>{pageItem.area} sqft</span>
                                                        </div>

                                                    </div>

                                                </div>
                                            </div>
                                        ))
                                    }

                                    
                                    { !pageItems.length && <div className="text-center py-5">No Properties Found</div> }
                                    

                                </div>

                                {/* pagination*/}
                                {/* {
                                    totalPages > 1 && (
                                        <nav className="mt-4">
                                            <ul className="pagination justify-content-center">
                                                <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                                                    <button className="page-link" onClick={()=>setPage((currpage)=>Math.max(1,currpage-1))}>Prev</button>
                                                </li>
                                                {
                                                    Array.from({length:totalPages}).map((_,idx)=>(
                                                        <li className={`page-item ${page == idx+1 ? "active" : ""}`} key={idx}>
                                                            <button className="page-link" onClick={()=>setPage(idx+1)}>{idx+1}</button>
                                                        </li>
                                                    ))
                                                }
                                                <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
                                                    <button className="page-link" onClick={()=>setPage((currpage)=>Math.min(totalPages,currpage+1))}>Next</button>
                                                </li>
                                            </ul>
                                        </nav>
                                    )
                                } */}

                                {/* pagination with buttons */}
                                {filtered.length > 0 && (

                                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center border-top small px-3 py-2 mt-4">

                                        {/* left side info  */}
                                        <div className="mb-2 mb-md-0">
                                            Page <strong>{page}</strong> of <strong>{totalPages}</strong> Total <strong>{filtered.length}</strong> Properties
                                        </div>

                                        {/* pagination btn  */}
                                        <nav>
                                            <ul className="pagination pagination-sm">
                                                <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                                                    <button className="page-link" onClick={()=>setPage((currpage)=>Math.max(1,currpage-1))}>Prev</button>
                                                </li>
                                                
                                                {/* page indicator  */}
                                                <li className="page-item disabled ">
                                                    <span className="page-link">{page} / {totalPages}</span>
                                                </li>

                                                <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
                                                    <button className="page-link" onClick={()=>setPage((currpage)=>Math.min(totalPages,currpage+1))}>Next</button>
                                                </li>
                                            </ul>
                                        </nav>                                    
                                    
                                    </div>

                                )}
                                
                            </>
                        )
                    }

                

            </section>

        </main>
    )
}


export default PropertyPage;