import { useEffect, useState } from "react";
import {
  FaExclamationTriangle,
  FaTimesCircle,
  FaClock,
  FaCalendarAlt,
} from "react-icons/fa";

import { db } from "../firebase";
import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import "../styles/notifications.css";

function Notification() {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "products"),
      (snapshot) => {

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        const filtered = data
          .filter((item) => item.stock <= 5)
          .sort((a, b) => {

            if (!a.updatedAt || !b.updatedAt) return 0;

            return b.updatedAt.seconds - a.updatedAt.seconds;

          });

        setNotifications(filtered);

      }
    );

    return () => unsubscribe();

  }, []);

  const getMessage = (product) => {

    if (product.stock === 0) {
      return `${product.name} telah kehabisan stok. Segera lakukan penambahan stok agar produk kembali tersedia.`;
    }

    return `${product.name} tersisa ${product.stock} ${product.unit}. Disarankan segera melakukan restok agar tidak kehabisan persediaan.`;

  };

  const formatDate = (timestamp) => {

    if (!timestamp) return "-";

    const date = timestamp.toDate();

    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  };

  const formatTime = (timestamp) => {

    if (!timestamp) return "-";

    const date = timestamp.toDate();

    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

  };
    return (
  <div className="notification-page">

    <div className="notification-list">

        {notifications.length > 0 ? (

          notifications.map((item) => (

            <div
              className="notification-item"
              key={item.id}
            >

              <div className="notification-left">

                <div className="notification-icon">

                  {item.stock === 0 ? (
                    <FaTimesCircle className="danger" />
                  ) : (
                    <FaExclamationTriangle className="warning" />
                  )}

                </div>

                <div className="notification-content">

                  <h3>
                    {item.stock === 0
                      ? "Stok Habis"
                      : "Stok Menipis"}
                  </h3>

                  <p>
                    {getMessage(item)}
                  </p>

                  <small className="notification-date">
                    <FaCalendarAlt />
                    {formatDate(item.updatedAt)}
                  </small>

                </div>

              </div>

              <div className="notification-right">

                <small className="notification-time">
                  <FaClock />
                  {formatTime(item.updatedAt)}
                </small>

              </div>

            </div>

          ))

        ) : (

          <div className="notification-empty">
            🎉 Tidak ada notifikasi. Semua stok produk dalam kondisi aman.
          </div>

        )}

      </div>

    </div>
  );
}

export default Notification;