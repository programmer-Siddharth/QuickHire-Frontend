import React from 'react'
import Home from './Home'
import Body from './Layout'
import Navbar from './Employee'
import Navbar_two from './Post_Jobs'
import PageNotFound from './NotFound'
import ServerError from './ServerError'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import {AllStates} from '../context/AllState'

function App() {
  return (
    <>
    <AllStates>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />} >
            <Route index element={<Home />}/>
            <Route path="findjobs" element={<Navbar />} />
            <Route path="postjobs" element={<Navbar_two />} />
            <Route path="servererror" element={<ServerError />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
      </AllStates>
    </>


  )

}

export default App
