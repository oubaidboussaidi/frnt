import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ContextProvider } from "./contexts/ContextProvider";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Ecommerce from "./pages/Ecommerce";
import Orders from "./pages/Orders";
import Employees from "./pages/Employees";
import Customers from "./pages/Customers";
import Calendar from "./pages/Calendar";
import Kanban from "./pages/Kanban";
import Line from "./pages/Charts/Line";
import Area from "./pages/Charts/Area";
import Bar from "./pages/Charts/Bar";
import Pie from "./pages/Charts/Pie";

const DashboardApp = () => {
  return (
    <ContextProvider>
      <div className="flex relative dark:bg-main-dark-bg">
        <Sidebar />

        <div className="dark:bg-main-dark-bg bg-main-bg min-h-screen w-full">
          <Navbar />
          <div className="p-4">
            <Routes>
              <Route path="/" element={<Ecommerce />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/kanban" element={<Kanban />} />
              <Route path="/line" element={<Line />} />
              <Route path="/area" element={<Area />} />
              <Route path="/bar" element={<Bar />} />
              <Route path="/pie" element={<Pie />} />
            </Routes>
          </div>
        </div>
      </div>
    </ContextProvider>
  );
};

export default DashboardApp;
