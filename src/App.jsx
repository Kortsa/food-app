import { Route, Routes, useSearchParams } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Home from "../src/Pages/Home/Home";
import { Cart } from "./Pages/Cart/Cart";
import { PlaceOrder } from "./Pages/PlaceOrder/PlaceOrder";
import { Footer } from "./components/Footer/Footer";
import { useState } from "react";
import { LoginPopup } from "./components/LoginPopup/LoginPopup";



function App() {
  const [showLogin, setShowLogin] = useState(false)
  return (
    <>
    {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></> }
    <div className="app">
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/placeorder" element={<PlaceOrder />} />
      </Routes>
     
    </div>
    <Footer />
    </>
  );
}

export default App;
