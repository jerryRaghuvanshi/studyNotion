import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import { Routes, Route } from "react-router-dom";

import './App.css'

function App() {

  const [isUserLogin, setUserLogin] = useState(false)

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      {/* Navbar */}
      <Navbar 
        isUserLogin={isUserLogin} 
        setUserLogin={setUserLogin} 
      />

      {/* Main Content */}
      <div className="w-11/12 max-w-300 mx-auto py-10">

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="login" element={<Login setUserLogin={setUserLogin} />} />
          <Route path="signup" element={<Signup setUserLogin={setUserLogin} />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Routes>

      </div>

    </div>
  )
}

export default App
