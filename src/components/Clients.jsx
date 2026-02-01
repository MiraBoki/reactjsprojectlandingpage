import React,{useState,useEffect} from "react";


const Clients = ()=>{

        const [clientimages , setClientImages] = useState({});

        useEffect(()=>{

            const importclientimages = async()=>{

                try{

                    const imageModules = await Promise.all([
                        import("./../assets/img/clients/client1.png"),
                        import("./../assets/img/clients/client2.png"),
                        import("./../assets/img/clients/client3.png"),
                        import("./../assets/img/clients/client4.png"),
                        import("./../assets/img/clients/client5.png")
                    ]);

                    // console.log(imageModules); // (6) [Module, Module, Module, Module, Module, Module]
                    console.log(imageModules[0].default); // /src/assets/img/clients/client1.png
                    
                    setClientImages({
                        client1:imageModules[0].default, // client1:/src/assets/img/clients/client1.png
                        client2:imageModules[1].default,
                        client3:imageModules[2].default,
                        client4:imageModules[3].default,
                        client5:imageModules[4].default
                    });
                    
                }catch(err){
                    console.log("Error loading client images : ",err);
                }
            }

            importclientimages();
            // console.log(import("./../assets/img/gallery/image1.jpg")); // Promise {<pending>}
         
        },[]);



        // console.log(Object.keys(clientimages)); // (5) ['client1', 'client2', 'client3', 'client4', 'client5']
        // console.log(Object.entries(clientimages)); // (5) [Array(2), Array(2), Array(2), Array(2), Array(2)]
        
        if(Object.keys(clientimages).length === 0){
            return <div className="text-center py-5">Loading Client Images...</div>
        }

    return(
        <>
        {/* Start Client Section */}
        <section class="p-3">
            <div class="container-fluid">

                {/* start title */}
                <div class="text-center">
                    <div class="col">
                        <h3 class="titles">Satisfied Clients</h3>
                        <p class="lead">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry.</p>
                    </div>
                </div>
                {/* end title  */}

                <div class="row">
                    <div class="col-md-12">
                        <ul class="clientlists">

                            {/* {
                                
                                Object.keys(clientimages).map((clientimage,idx)=>(
                                    <li key={idx}>
                                        <img src={clientimages[clientimage]} alt={clientimage} />
                                    </li>
                                ))

                            } */}


                            {
                                
                                Object.entries(clientimages).map(([key,src])=>(
                                    <li key={key}>
                                        <img src={src} alt={key} />
                                    </li>
                                ))

                            }

                        </ul>
                    </div>
                </div>

            </div>
        </section>
        {/* End Client Section */}
        </>
    )
}

export default Clients;