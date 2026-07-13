import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaUser, FaSignOutAlt, FaUserEdit } from "react-icons/fa";
import { auth } from "../firebase";
import "./Navbar.css";

function Navbar({ user }) {

  const location = useLocation();
  const navigate = useNavigate();

  const [showProfile, setShowProfile] = useState(false);

  let title = "Dashboard";

  if (location.pathname === "/products")
    title = "Daftar Produk";

  if (location.pathname === "/notifications")
    title = "Notifikasi";

  if (location.pathname === "/reports")
    title = "Laporan";

  const handleLogout = async () => {

    await auth.signOut();

    navigate("/");

  };

  return (

    <>

      <div className="navbar">

        <div className="navbar-left">

          <h2>{title}</h2>

          <p>Kelola stok toko dengan lebih rapi</p>

        </div>

        <div className="navbar-right">

          <div
            className="profile-btn"
            onClick={() => setShowProfile(true)}
          >

            {

              user?.photoURL ? (

                <img
                  src={user.photoURL}
                  alt="profile"
                  className="profile-image"
                />

              ) : (

                <FaUser />

              )

            }

          </div>

        </div>

      </div>

      {/* PANEL PROFIL */}

      {

        showProfile && (

          <div
            className="profile-overlay"
            onClick={() => setShowProfile(false)}
          >

            <div
              className="profile-sidebar"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="profile-top">

                {

                  user?.photoURL ? (

                    <img
                      src={user.photoURL}
                      alt="profile"
                      className="sidebar-avatar"
                    />

                  ) : (

                    <FaUser className="sidebar-icon" />

                  )

                }

                <h3>

                  {user?.displayName || "Pemilik UMKM"}

                </h3>

                <p>

                  {user?.email}

                </p>

                <span>

                  Pemilik UMKM

                </span>

              </div>

              <div className="profile-menu">

                <button>

                  <FaUserEdit />

                  Edit Profil

                </button>

                <button
                  className="logout-profile"
                  onClick={handleLogout}
                >

                  <FaSignOutAlt />

                  Keluar

                </button>

              </div>

            </div>

          </div>

        )

      }

    </>

  );

}

export default Navbar;