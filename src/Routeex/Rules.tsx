import React from "react";
import { BrowserRouter,Route,Routes } from "react-router-dom";
import Menu from "./Menu";
import Demo1 from "./Demo1";
import Land from "./Land";
import Demo2 from "./Demo2";
import Getid from "./Getid";
import Getnmloc from "./Getnmloc";
import Getdetails from "./Getdetails";
import Showuser from "./Showuser";
import Dashboard from "./Dashboard";
import Login from "./Login";
import Contact from "./Nested/Contact";
import Product from "./Nested/Product";
import Items from "./Items";
import Showcart from "./Showcart";
import Profile from "./Profile";
import Edituser from "./Edituser";
import Details from "./Details";

const Rules=()=>{
    return(
        <>
          <BrowserRouter>
          <Menu/>
            <Routes>
              <Route path="/" element={<Land/>}/>
             <Route path="/test1" element={<Demo1/>}/>
             <Route path="/test2" element={<Demo2/>}/>
             <Route path="/test3/:userid" element={<Getid/>}/>
             <Route path="/show/:usernm/:userloc" element={<Getnmloc/>}/>
             <Route path="/test4" element={<Getdetails/>}/>
             <Route path="/getuser/:uid" element={<Showuser/>}/>
             <Route  path="/login" element={<Login/>}/> 
             <Route  path="/dashboard" element={<Dashboard/>}>
                    <Route path="contact" element={<Contact/>}/>
                    <Route path="product" element={<Product/>}/>
             </Route>
             <Route path="/items" element={<Items/>}/>
             <Route path="/showcart/:itemname/:itemdesc/:itemprice/:quantity" element={<Showcart/>}/>
             <Route path="/profile/:name/:email/:dept" element={<Profile/>}/>
             <Route path="/edituser/:username/:useremail/:userdept" element={<Edituser/>}/>
             <Route path="/details" element={<Details/>}/>
            </Routes>
          
          </BrowserRouter>
        </>
    )
}




export default Rules