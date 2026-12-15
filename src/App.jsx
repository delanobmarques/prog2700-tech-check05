import { Routes, Route } from 'react-router'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './components/Home'
import Recipes from './components/Recipes'

// PROVIDED - the routes are already set up. You do not need to change this file.
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
