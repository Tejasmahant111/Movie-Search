import { useState } from 'react'
import Navbar from './Components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Watchlist from './Pages/Watchlist'
import Footer from './Components/Footer'


function App() {
  const [wlist, setWlist] = useState([]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home wlist={wlist} setWlist={setWlist}/>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/watchlist" element={<Watchlist wlist={wlist} setWlist={setWlist}/>} />
      </Routes>
      <Footer />
    </BrowserRouter>

  ) 
}

export default App
