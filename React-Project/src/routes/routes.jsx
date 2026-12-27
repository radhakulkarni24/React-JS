import React from "react";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ContactForm from "../components/Contact-Form";
import Counter from "../components/Counter";
import TabComponent from "../components/Tabs";
import Accordion from "../components/Accordion";


const ReactRouters = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={Counter}> </Route>
        <Route path='/contact-form' Component={ContactForm}></Route>
        <Route path='/tabs' Component={TabComponent}></Route>
        <Route path='/accordion' Component={Accordion}></Route>
      </Routes>
    </BrowserRouter>
  )
};


export default ReactRouters;