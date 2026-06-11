import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { Route,BrowserRouter as Router, Routes } from 'react-router-dom'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'

const App = () => {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={< Home/>} />
        <Route path='/movie/:id' element={< MovieDetail/>} />
      </Routes>
    </Router>
  )
}

export default App