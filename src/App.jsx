import React from 'react'
import Home from './components/Home'
import Bollywood from './components/Bollywood'
import Hollywood from './components/Hollywood'
import Technology from './components/Technology'
import Fitness from './components/Fitness'
import { BrowserRouter, Routes,Route,Link } from 'react-router-dom'
import "./App.css"
import Navbar from './components/Navbar'
import {useContext} from 'react'
import { ThemeContext } from './context/ThemeContext'



const App = () => {

  const {theme} = useContext(ThemeContext)

  return (
    
    <div className={theme}>
      <BrowserRouter>
       <Navbar/>
     
      <Routes>
        <Route path="/" element = {<Home/>}/>
        <Route path="/bollywood" element = {<Bollywood/>}/>
        <Route path="/hollywood" element = {<Hollywood/>}/>
        <Route path="/tech" element = {<Technology/>}/>
        <Route path="/fitness" element = {<Fitness/>}/>
      </Routes>
      </BrowserRouter>
      
    </div>
    
  )
}

export default App

