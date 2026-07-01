import React from "react";
import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import RootLayout from "./Layout/RootLayout";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Product from "./Pages/Product";
import About from "./Pages/About";
import ProductDetail from "./Pages/ProductDetail";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootLayout></RootLayout>}>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/About" element={<About></About>}></Route>
            <Route path="/Product" element={<Product></Product>}></Route>
            <Route path="/Contact" element={<Contact></Contact>}></Route>
            <Route path="/ProductDetail/:id" element={<ProductDetail></ProductDetail>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
