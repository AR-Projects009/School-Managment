import React from "react";
import "../Admin_Panel_CSS/Sidebar.css";
import {
  BsGrid1X2Fill,
  BsPeopleFill, // Students
  BsPersonBadgeFill,
  BsBuildingFill,
  BsClipboardDataFill,
  BsCashCoin,
  BsMegaphoneFill,
  BsExclamationTriangleFill,
} from "react-icons/bs";
import { Link } from "react-router-dom";

function SideBar() {
  const menuItems = [
    { id: 1, name: "Dashboard", icon: <BsGrid1X2Fill />, path: "/" },
    { id: 2, name: "Students", icon: <BsPeopleFill />, path: "/student" },
    { id: 3, name: "Teachers", icon: <BsPersonBadgeFill />, path: "/teacher" },
    { id: 4, name: "Classes", icon: <BsBuildingFill />, path: "/class" },
    { id: 5, name: "Exams", icon: <BsClipboardDataFill />, path: "/exam" },
    { id: 6, name: "Fees", icon: <BsCashCoin />, path: "/fee" },
    { id: 7, name: "Notices", icon: <BsMegaphoneFill />, path: "/notice" },
    {
      id: 8,
      name: "Complaints",
      icon: <BsExclamationTriangleFill />,
      path: "/complain",
    },
  ];

  return (
    <aside className="sidebar">
      <div className="title">
        <h1>AR School </h1>
      </div>
      <div className="tabs">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id} className="menu-item">
              <Link to={item.path} className="menu-link flex items-center">
                <span className="icon">{item.icon}</span>
                <span className="menu-text">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default SideBar;
