import React from "react";
import logo from "../assets/images/logo.png";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">

        <NavLink className=" bg-orange px-4 fw-semibold" to="/blogs">
          ابدأ القراءة
        </NavLink>

        <div className="collapse navbar-collapse justify-content-center" id="adasaNavbar">
          <ul className="navbar-nav gap-4">
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">من نحن</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/blogs">المدونة</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/">الرئيسية</NavLink>
            </li>
          </ul>
        </div>


        <div className="navbar-brand d-flex align-items-center gap-2 ms-auto flex-row-reverse">
          <img src={logo} width={40} alt="logo" />
          <div className="text-end">
            <div className="brand-title">عدسة</div>
            <div className="brand-subtitle" style={{ color: "orange" }}>
              عالم التصوير الفوتوغرافي
            </div>
          </div>
        </div>

        
      </div>
    </nav>
  );
}
