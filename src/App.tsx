
import './App.css'
import { Routes,Route } from 'react-router-dom'

import { LoginForm } from '@/pages/login'
import { Home } from './pages/home'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<LoginForm/>}/>
        <Route path='/home' element={<Home/>}/>
      </Routes>
    </>
  )
}

export default App
