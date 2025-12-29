import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './components/Nav.jsx'
import Banner from './components/Bannar.jsx'
import Sidebar from './components/Sidebar.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
 <div>

 <Nav/>

      <div className="main">
        <Sidebar />

        <div className="content">
          <Banner />
          <About />
           <Projects />
        
        </div>
      </div>


 </div>
  )
}

export default App
