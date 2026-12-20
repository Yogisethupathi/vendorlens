import {BrowserRouter,Routes,Route} from "react-router-dom"
import Landingpage from "./Landingpage"
import Loginpage from "./Loginpage"
import Dashboard from "./Dashboard"
import SignIn from "./Signpage"
import './App.css';

function App() {
 
  return (
 <>
 <BrowserRouter>
 <Routes>
 <Route path="/" element={<Landingpage/>} />
 <Route path="/Login" element={<Loginpage/>} />
 <Route path="/Dashboard" element={<Dashboard/>} />
 <Route path="/signIn" element={<SignIn/>} />
 </Routes>
 </BrowserRouter>
 </>
  )
}

export default App
