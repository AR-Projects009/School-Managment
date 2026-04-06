import React from "react";
import "./Admin_Panel_Router.css";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./Admin_Panel_Components/Dashboard";
import Students from "./Admin_Panel_Components/Students";
import Teachers from "./Admin_Panel_Components/Teachers";
import Classes from "./Admin_Panel_Components/Classes";
import Exams from "./Admin_Panel_Components/Exams";
import Fees from "./Admin_Panel_Components/Fees";
import Notices from "./Admin_Panel_Components/Notices";
import Complaints from "./Admin_Panel_Components/Complaints";

function Admin_Panel_Routers() {
  return (
    <div className="Admin_Router">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/student" element={<Students />} />
        <Route path="/teacher" element={<Teachers />} />
        <Route path="/class" element={<Classes />} />
        <Route path="/exam" element={<Exams />} />
        <Route path="/fee" element={<Fees />} />
        <Route path="/notice" element={<Notices />} />
        <Route path="/complain" element={<Complaints />} />
      </Routes>
    </div>
  );
}

export default Admin_Panel_Routers;
