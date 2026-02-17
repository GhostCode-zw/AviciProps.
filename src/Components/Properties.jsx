import React from "react";
import { useSearchParams } from "react-router-dom";
import OurProperties from "./OurProperties";
import Footer from "./Footer";
import PropertyListings from "./PropertyListings";
import Navbar from "./Navbar";

function Properties() {
    const [searchParams] = useSearchParams();
    
    const searchProps = {
        keyword: searchParams.get('keyword') || '',
        category: searchParams.get('category') || '',
        location: searchParams.get('location') || ''
    };

    return (
       <div>

        <Navbar />
        <OurProperties />
        <PropertyListings {...searchProps} />    
        <Footer />  

       </div> 
        


    )
}

export default Properties;

