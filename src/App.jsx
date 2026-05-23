import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Footer from './components/footer'
import CardList from './components/cardList'
import { Routes, Route } from 'react-router-dom'
import CardDetails from './components/cardDetails'
import { ToastContainer } from 'react-toastify'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<CardList/>} />
        <Route path='/card/:id' element={<CardDetails />} />
      </Routes>
      {/* <CardList /> */}
      <Footer />
      <ToastContainer />
    </>
  )
}

export default App
