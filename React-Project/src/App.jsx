import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Counter from './components/Counter';
import ContactForm from './components/Contact-Form';
import ReactRouter from "./routes/routes.jsx"

import './App.css'

function App() {
  return (
    <>
      <ReactRouter />
    </>
  )
}

export default App
