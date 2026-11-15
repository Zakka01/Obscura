import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import Home from './Pages/Home'
import PopUp from "./Componenets/imagePopUp"
import './App.css'

function App() {

  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  return (
    <>
      <Routes location={backgroundLocation || location}>
        <Route path="/" element={<Home/>}/>
        <Route path="/Image/:imageSlug" element={<PopUp/>}/>
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/Image/:imageSlug" element={<PopUp image={location.state.image} />} />
        </Routes>
      )}
      </>
  )
}

export default App
