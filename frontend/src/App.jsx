import Login from './pages/Login';
import Register from './pages/Register';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Rentals from './pages/Rentals';
import RentCar from './pages/RentCar';
import Fleet from './pages/Fleet';
import React from 'react'

export default function App() {
  return (
    <div className='d-flex flex-column min-vh-100'>
      <Navbar />
      <main className='flex-grow-1 container py-4'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cars/:id' element={<RentCar />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/cars' element={<Fleet />} />
          <Route path='/rentals' element={<Rentals />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
