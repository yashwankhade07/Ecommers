import './App.css'
import { Routes, Route, Navigate } from "react-router-dom";
import Login from './pages/auth/Login';
import User from './pages/user/User';
import Admin from './pages/admin/Admin';
import Register from './pages/auth/Register';
import ManageProducts from "./pages/admin/ManageProducts";
import ManageOrders from "./pages/admin/ManageOrders";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageCategories from "./pages/admin/ManageCategories";
import Home from "./pages/user/Home";
import Products from "./pages/user/Products";
import Cart from './pages/user/Cart';
import MyOrders from './pages/user/MyOrders';
import Profile from './pages/user/Profile';
import AdminProfile from './pages/admin/AdminProfile';
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {

  return (
    <Routes>
      <Route path='/' element={<Navigate to={"/Login"} />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />

      <Route path='/admin' element={<Admin />} >
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<ManageProducts />} />
        <Route path="orders" element={<ManageOrders />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>
      <Route path="/shop" element={<User />}>

        <Route index element={<Home />} />

        <Route path="products" element={<Products />} />

        <Route path="cart" element={<Cart />} />

        <Route path="orders" element={<MyOrders />} />

        <Route path="profile" element={<Profile />} />

      </Route>
    </Routes>
  )
}

export default App
