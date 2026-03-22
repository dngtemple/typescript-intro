import './App.css'
import {lazy , Suspense} from "react"
import { Routes, Route } from 'react-router-dom'
import { LoginForm } from '@/pages/login'
import {Spinner } from "@/components/ui/spinner"
const DashboardLayout = lazy(() => import('@/layout/dashboard'))
const Home = lazy(() => import('@/pages/home'))


function App() {
  return (
    <Routes>
      <Route path='/' element={<LoginForm/>}/>
      <Route path='/dashboard' element={
        <Suspense fallback={<div className='flex items-center justify-center h-screen'><Spinner  className='size-10'/></div>}>
          <DashboardLayout />
        </Suspense>
      }>
        <Route path='/dashboard/home' element={
          <Home />
        } />
      </Route>
    </Routes>
  )
}

export default App
