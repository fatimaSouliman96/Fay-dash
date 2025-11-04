import toast, { Toaster } from 'react-hot-toast'
import './App.css'
import NavBar from './components/navBar/NavBar'
import SideBar from './components/sideBar/SideBar'
import { Outlet } from 'react-router'
import { useEffect } from 'react'



function App() {
  
  useEffect( () => {
    setTimeout(() => {
      toast("Hello, Admin! 😄😄")
    }, 1000);
  } , [])
  
  
  return (
    <div className='flex app' >
      <Toaster position='top-right' />
      <SideBar />
      <div className='side-rigth relative flex flex-col justify-start ml-64 ' >
        <NavBar />
        <Outlet />
      </div>
    </div>


  )
}

export default App
