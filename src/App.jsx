import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import Home from "./page/Home";
import About from "./page/About";
import Menu from "./page/Menu";
import Store from "./page/Store";
import Sale from "./page/Sale";
import Event from "./page/Event";
import Cake from "./page/Cake";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/store" element={<Store />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/event" element={<Event />} />
        <Route path="/menu/cake" element={<Cake />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
