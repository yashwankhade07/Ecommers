import './App.css'
import { Routes, Route, Navigate } from "react-router-dom";
import Login from './pages/auth/Login';
import User from './pages/User';
import Admin from './pages/Admin';
import Register from './pages/auth/Register';

function App() {

  return (
    <Routes>
      <Route path='/' element = {<Navigate to={"/Login"}/>}/>
      <Route path='/login' element = {<Login/>}/>
      <Route path='/register' element = {<Register/>}/>
      <Route path='/user' element = {<User/>}/>
      <Route path='/admin' element = {<Admin/>}/>
    </Routes>
  )
}

export default App
