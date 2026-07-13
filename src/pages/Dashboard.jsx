import { useEffect, useState } from "react";
import "../styles/dashboard.css";

import {
  FaBoxes,
  FaExclamationTriangle,
  FaTimesCircle,
} from "react-icons/fa";

import StatCard from "../components/StatCard";

import { db } from "../firebase";
import { 
  collection, 
  query,
  orderBy,
  limit,
  getDocs,
  onSnapshot,
  } from "firebase/firestore";

function Dashboard() {

  const [totalProduk, setTotalProduk] = useState(0);
  const [stokMenipis, setStokMenipis] = useState(0);
  const [stokHabis, setStokHabis] = useState(0);
  const [nilaiStok, setNilaiStok] = useState(0);
  const [activities, setActivities] = useState([]);

  const fetchDashboard = async () => {
    try {

      const querySnapshot = await getDocs(
        collection(db, "products")
      );

      const products = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Total Produk
      setTotalProduk(products.length);

      // Produk stok menipis (1 - 5)
      setStokMenipis(
        products.filter(
          (item) => item.stock > 0 && item.stock <= 5
        ).length
      );

      // Produk stok habis
      setStokHabis(
        products.filter(
          (item) => item.stock === 0
        ).length
      );

      // Total nilai stok
      const totalNilai = products.reduce(
        (total, item) => total + (item.price * item.stock),
        0
      );

      setNilaiStok(totalNilai);

    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
  fetchDashboard();
}, []);

useEffect(() => {

  const q = query(
    collection(db, "activities"),
    orderBy("createdAt", "desc"),
    limit(5)
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setActivities(data);

  });

  return () => unsubscribe();

}, []);

const formatDate = (timestamp) => {

  if (!timestamp) return "";

  const date = timestamp.toDate();

  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

};

  return (
    <div className="dashboard-page">

      {/* Statistik */}

      <div className="stats-grid">

        <StatCard
          title="Total Produk"
          value={totalProduk}
          icon={<FaBoxes size={24} />}
          color="#16c47f"
        />

        <StatCard
          title="Stok Menipis"
          value={stokMenipis}
          icon={<FaExclamationTriangle size={24} />}
          color="#f59e0b"
        />

        <StatCard
          title="Stok Habis"
          value={stokHabis}
          icon={<FaTimesCircle size={24} />}
          color="#ef4444"
        />

        <StatCard
          title="Nilai Stok"
          value={`Rp ${nilaiStok.toLocaleString("id-ID")}`}
          icon={<FaBoxes size={24} />}
          color="#0f172a"
        />

      </div>

      {/* Aktivitas */}

      <div className="dashboard-bottom">

        <div className="activity-card">

          <h4>🕒 Aktivitas Terbaru</h4>

<ul>

  {activities.length > 0 ? (

    activities.map((item) => (

      <li key={item.id} className="activity-item">

        <span className="activity-action">
          {item.action}
        </span>

        <span className="activity-date">
          {formatDate(item.createdAt)}
        </span>

      </li>

    ))

  ) : (

    <li>Belum ada aktivitas.</li>

  )}

</ul>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;