import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FaChartPie,
  FaBoxes,
  FaBell,
  FaChartLine,
  FaSignOutAlt,
} from "react-icons/fa";

import { db } from "../firebase";
import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import "./Sidebar.css";

function Sidebar() {

  const navigate = useNavigate();

  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "products"),
      (snapshot) => {

        const products = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const count = products.filter(
          (item) => item.stock <= 5
        ).length;

        setNotificationCount(count);

      }
    );

    return () => unsubscribe();

  }, []);

  return (
    <div className="sidebar">

      <div className="logo-section">

        <div className="logo-icon">
          📦
        </div>

        <div>
          <h3>
            Stock<span>Ku</span>
          </h3>

          <p>untuk UMKM</p>
        </div>

      </div>

      <nav>

        <NavLink to="/dashboard">
          <FaChartPie />
          Dashboard
        </NavLink>


        <NavLink to="/products">
          <FaBoxes />
          Daftar Produk
        </NavLink>

        <NavLink
          to="/notifications"
          className="notification-link"
        >
      
          <FaBell />

          <span>Notifikasi</span>

          {notificationCount > 0 && (
            <span className="notification-count">
              {notificationCount}
            </span>
          )}

        </NavLink>

        <NavLink to="/reports">
          <FaChartLine />
          Laporan
        </NavLink>
        

        <div
          className="logout"
          onClick={() => navigate("/")}
        >
          <FaSignOutAlt />
          Keluar
        </div>

      </nav>

    </div>
  );
}

export default Sidebar;