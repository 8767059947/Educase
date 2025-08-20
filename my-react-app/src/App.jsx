import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import WelcomePage from './components/WelcomePage'
import LoginPage from './components/LoginPage'
import CreateAccountPage from './components/CreateAccountPage'
import { Route, Routes } from 'react-router-dom'
import ProfilePage from './components/ProfilePage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path='/' element={<WelcomePage/ >}/>
      <Route path='/login' element={<LoginPage/ >}/>
      <Route path='/signup' element={<CreateAccountPage/ >}/>
      <Route path='/profile' element={<ProfilePage/ >}/>
    </Routes>
  )
}

export default App
