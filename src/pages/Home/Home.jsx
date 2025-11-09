import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header/Header";
import SearchForm from "../../components/SearchForm/SearchForm";


const Home = () => {
  return (
    <main className="home">
      <Header />
      <Outlet />
    </main>
  );
};

export default Home;
