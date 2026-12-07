
import { useState } from 'react'
import {NavLink, Routes, Route } from "react-router-dom";
import './App.css';
import Kezdolap from "./pages/Kezdolap";
import EgitestTorles from "./pages/EgitestTorles";
import NaprendszerEgitest from "./pages/NaprendszerEgitest";
import Ujegitest from "./pages/UjEgitest";


function App() {


  return (
    <>
      <header>
            <NavLink className="nav-link active" to="/" >Kezdőoldal</NavLink>        
                      
            <NavLink className="nav-link" to="/">A naprendszer égitestjei</NavLink>             
                                  
            <NavLink className="nav-link" to="/">Új égitest feltöltése</NavLink>             
                            
            <NavLink className="nav-link" to="/">Égitest törlése</NavLink>                         
      </header>  

      <main>
        <Routes>
          <Route path="/" element={<Kezdolap/>}/>
          <Route path="/EgitestTorles" element={<Kezdolap/>}/>
          <Route path="/UjEgitest" element={<Kezdolap/>}/>
          <Route path="/NaprendszerEgitest" element={<Kezdolap/>}/>
        </Routes>
      </main>                                           
    </>
  )
}

export default App
