import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Counter from './components/Counter';
import ContactForm from './components/Contact-Form';
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={Counter}> </Route>
        <Route path='/contact-form' Component={ContactForm}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
