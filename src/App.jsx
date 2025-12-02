import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Landing/Hero/Hero'
import Products from './components/Landing/Products/Products'
import Info from './components/Landing/Info/Info'
import LastPage from './components/Landing/LastPage/LastPage'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div className='app'>
      <Navbar />
      <Hero />
      <Products />
      <Info />
      <LastPage />
      <Footer />
    </div>
  )
}

export default App