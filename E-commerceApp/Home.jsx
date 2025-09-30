import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Nvabar';
import Product from './Product';
import Swipeimg from './Swipeimg';
import Footer from './Footer';

function Home() {
  const nav = useNavigate();

  useEffect(() => {
    const isLogged = localStorage.getItem("isLogged") === "true";
    const role = localStorage.getItem("role");

    // If admin is logged in, redirect to dashboard
    if (isLogged && role === "admin") {
      nav("/admin/dashboard", { replace: true });
    }
  }, [nav]);

  return (
    <div>
      <Navbar />
      <Swipeimg />
      <Product />
      {/* <About /> */}
      <Footer />
    </div>
  );
}

export default Home;
