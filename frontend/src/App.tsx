import { Link, Navigate, Route, Routes } from "react-router-dom";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";

export default function App () {
  return (
    <div>
      <nav style={{marginBottom : '20px'}}>
        <Link to="/register">Register</Link>
        <Link to="login">Login</Link>
      </nav>
      <Routes>
      <Route path="/" element={<Navigate to={"/register"}/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
\
      </Routes>
    </div>
  )
}