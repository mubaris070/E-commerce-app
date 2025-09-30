import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './Protectrouter';

import Login from './Login';
import Register from './Register';
import Home from './Home';
import Adidas from './Category/Adidas';
import Nike from './Category/Nike';
import Puma from './Category/Puma';
import NewBalance from './Category/NewBalance';
import Asics from './Category/Asics';
import Cartview from './Cartview';
import About from './About';
import Productdetails from './Productdetails';
import Product from './Product';
import Wishview from './Wishview';
import Orderdetail from './Orderdetail';
import Delivery from './Delivery';
import Admin from './Admin/Admin';
import Adminuser from './Admin/Adminuser';
import Admindash from './Admin/Admindash';
import Productadd from './Admin/Productadd';
import AdminProduct from './Admin/Adminproducts';
import Productedit from './Admin/Productedit';
import Adminorder from './Admin/Adminorder';

function Routing() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/productdtl/:id" element={<Productdetails />} />
        <Route path="/product" element={<Product />} />
        <Route path="/Adidas" element={<Adidas />} />
        <Route path="/Nike" element={<Nike />} />
        <Route path="/Puma" element={<Puma />} />
        <Route path="/NewBalance" element={<NewBalance />} />
        <Route path="/Asics" element={<Asics />} />

        {/* User-Protected Routes */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cartview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <Wishview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orderdtl"
          element={
            <ProtectedRoute>
              <Orderdetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/delivery"
          element={
            <ProtectedRoute>
              <Delivery />
            </ProtectedRoute>
          }
        />

        {/* Admin-Protected Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly={true}>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute adminOnly={true}>
              <Admindash />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute adminOnly={true}>
              <Adminuser />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/productadd"
          element={
            <ProtectedRoute adminOnly={true}>
              <Productadd />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/productedit/:id"
          element={
            <ProtectedRoute adminOnly={true}>
              <Productedit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute adminOnly={true}>
              <Adminorder />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default Routing;
