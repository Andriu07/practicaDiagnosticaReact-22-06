import {BrowserRouter as Router, Routes, Route} 
from 'react-router'

import Home from './pages/Home'
import About from './pages/About'
import Nav from './components/Nav'
import Provideers from "./pages/Provideers"

function App() {

  return (
    <>
    <Router>
|    <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/provideersx" element={<Provideers />} />
      </Routes>
    </Router>
    
    </>
  )
}

export default App;