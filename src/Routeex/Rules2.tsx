import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Getinfo from "./Getinfo";
import Usersshow from "./Usersshow";

const Rules2=()=>{



    return(
        <>
         <BrowserRouter>
           <Routes>
               <Route path="/test7" element={<Getinfo />} />
              <Route path="/" element={<Usersshow />} />
           </Routes>
         
         
         </BrowserRouter>
        
        </>
    )
}



export default Rules2;
