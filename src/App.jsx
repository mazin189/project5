import React from 'react'
import './App.css'
import Navbar from './Components/Navbar.jsx'
import Hero from './Components/Hero.jsx'
import Skills from "./Components/Skills.jsx"
import Footer from './Components/Footer.jsx'
import portfolioImage from "./assets/portfolioImage.png"

function App() {

return (
<>
<div style={{backgroundImage : `url(${portfolioImage})`}}>
<Navbar />
<Hero />
<Skills />
<Footer />
</div>

</>
)
}

export default App