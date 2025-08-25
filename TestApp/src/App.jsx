import { useState } from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Login from './Components/Login'
import Homepage from './Components/Homepage'
import SignUp from './Components/SignUp'
import { useAuth } from './Components/Context/AuthContext'
import Admindashboard from './Components/Admindashboard'
import Userdashboard from './Components/Userdashboard'
import Ownerdashboard from './Components/Ownerdashboard'


function App() {
  const [count, setCount] = useState(0)
  const { loading} = useAuth;

  if(loading) return<p>Loading...</p>;
  return (
    <>
      <Navbar /> 
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/admin-dashboard' element={<Admindashboard />} />
        <Route path='/user-dashboard' element={<Userdashboard/>} />
        <Route path='/owner-dashboard' element={<Ownerdashboard />} />
      </Routes>
    </>
  )
}

export default App
