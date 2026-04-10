import { Routes, Route } from "react-router-dom";
import Home from "../src/pages/Home";
import Events from "../src/pages/Events";
import About from "../src/pages/About";
import Contact from "../src/pages/Contact";
import Service from "../src/pages/Service";
import Navbar from "./components/Navbar";
import Photo from "./pages/Photo";
import Login from "../src/pages/Login";



const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/service" element={<Service/>} />
      <Route path="/events" element={<Events/>} />
      <Route path="/photo" element={<Photo/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/login" element={<Login/>} />
      
    </Routes>
    
    </>
  );
}

export default App;