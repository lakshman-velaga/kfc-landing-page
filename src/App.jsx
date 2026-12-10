import React from "react";
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import'./App.css'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <section id="menu" className="sample-menu" aria-labelledby="menu-title">
        <h2 id="menu-title">Sample menu</h2>
        <ul>
          <li>Fried chicken bucket</li>
          <li>Chicken burger</li>
          <li>Fries</li>
        </ul>
      </section>
    </div>
  )
}

export default App
