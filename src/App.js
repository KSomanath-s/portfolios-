import React from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
const App = () => {
  return (
    <>
     <div className="container">
      <Header/>
      <Banner/>
      <About/>
      <Contact/>
      <Footer/>
    </div>  
    </>
  )
}

export default App