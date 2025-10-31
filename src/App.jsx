import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Cakes from "./pages/Cakes"
import CakeDetail from "./pages/CakeDetail"
import Profile from "./pages/Profile"
import Order from "./pages/Order"
import Address from "./pages/Address"
import Prowishlist from "./pages/Prowishlist"
import Changepassword from "./pages/Changepassword"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import AdminDashboard from "./pages/AdminDashboard"
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cake' element={<Cakes />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/order' element={<Order />} />
          <Route path='/address' element={<Address />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path='/pro-password' element={<Changepassword />} />
          <Route path='/pro-wishlist' element={<Prowishlist />} />
          <Route path='/cake-detail' element={<CakeDetail />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}