import { useState } from 'react'
import { ToastContainer } from "react-toastify";

import './App.css'
import Routing from './E-commerceApp/Routing'

function App() {


  return (
    <>

    <Routing/>
    <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

     
    </>
  )
}

export default App
