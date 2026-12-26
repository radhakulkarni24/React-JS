import React from "react";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ContactForm from "../components/Contact-Form";
import Counter from "../components/Counter";
import TabComponent from "../components/Tabs";

const ReactRouters=()=>{
    console.log("neviagted......")
    return(
        <BrowserRouter>
        <Routes>
          <Route path='/' Component={Counter}> </Route>
          <Route path='/contact-form' Component={ContactForm}></Route>
          <Route path='/tabs' Component={TabComponent}></Route>
        </Routes>
      </BrowserRouter>
    )
};


export default ReactRouters;