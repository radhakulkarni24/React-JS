import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Counter from './components/Counter';
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={Counter}> </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
