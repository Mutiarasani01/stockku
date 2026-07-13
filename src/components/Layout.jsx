import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { auth } from "../firebase";
import { useEffect, useState } from "react";

function Layout({ children }) {
  const [user, setUser] = useState(null);

  // ambil user login
  useEffect(() => {
    const currentUser = auth.currentUser;
    setUser(currentUser);
  }, []);

  return (
    <div style={{ display: "flex" }}>
      
      {/* kirim user ke sidebar */}
      <Sidebar user={user} />

      <div
        style={{
          flex: 1,
          background: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        
        {/* kirim user ke navbar juga (opsional kalau nanti dipakai) */}
        <Navbar user={user} />

        {/* CONTENT HALAMAN */}
        {children}

      </div>
    </div>
  );
}

export default Layout;