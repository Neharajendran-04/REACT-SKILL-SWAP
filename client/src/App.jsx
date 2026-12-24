import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Explore from './Pages/Explore'
import Requests from './Pages/Requests'
import Dashboard from './Pages/Dashboard'
import Profile from './Pages/Profile'
import UserProfile from './Pages/UserProfile'
import PageNotFound from './Pages/Pnf'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/explore' element={<Explore />} />
        <Route path='/requests' element={<Requests />} />
        <Route path="/user/:userId" element={<UserProfile />} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />
    </>
  )
}

export default App

