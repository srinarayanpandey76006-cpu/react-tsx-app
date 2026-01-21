import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Menu2 from "./Menu2";
import Hero from "./Hero";
import About from "./About";
import Service from "./Service";
import Contact from "./Contact";
const Rules4=()=>{
    return(
        <>
        <BrowserRouter>
         <Menu2/>
         <Routes>
            <Route path="/sigma1" element={<Hero/>}/>
            <Route path="/sigma2" element={<About/>}/>
            <Route path="/sigma3" element={<Service/>}/>
            <Route path="/sigma4" element={<Contact/>}/>
         </Routes>
        
        </BrowserRouter>
        
        </>
    )

}



export default Rules4;