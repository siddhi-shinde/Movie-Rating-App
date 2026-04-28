import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min'; 
import movies from './data.js'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './components/HomePage.jsx';
import AddMovie from './components/AddMovie.jsx';

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='addmovie' element={<AddMovie />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App