import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Otp from "./pages/Otp";
import ForgotPassword from "./pages/ForgetPassword";
import EmployeProfile from "./pages/Employeprofile";


 
function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/forgetpassword" element={<ForgotPassword/>} />
        <Route path="/otp" element={<Otp/>} />
        <Route path="/employeprofile" element={<EmployeProfile/>} />
        


      </Routes>
    </BrowserRouter>
  );
}
 
export default App;