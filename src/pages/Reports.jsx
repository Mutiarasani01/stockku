import { useState } from "react";
import { FaFilePdf } from "react-icons/fa";
import "../styles/reports.css";

function Reports() {

  // Ambil bulan dan tahun saat ini secara otomatis
  const currentMonth = new Date().toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const [month, setMonth] = useState(currentMonth);

  // sementara masih dummy
  const products = [
    {
      name: "Beras Premium",
      stock: 30,
      status: "Aman",
    },
    {
      name: "Minyak Goreng",
      stock: 5,
      status: "Menipis",
    },
    {
      name: "Gula Pasir",
      stock: 2,
      status: "Menipis",
    },
    {
      name: "Sabun Cuci",
      stock: 0,
      status: "Habis",
    },
    {
      name: "Susu UHT",
      stock: 18,
      status: "Aman",
    },
  ];

  const handlePrintReport = () => {

    const reportWindow = window.open("", "", "width=900,height=700");

    reportWindow.document.write(`

      <html>

      <head>

      <title>Laporan StockKu</title>

      <style>

      body{
        font-family:Arial;
        padding:40px;
        color:#222;
      }

      h1{
        text-align:center;
      }

      h3{
        text-align:center;
        margin-bottom:30px;
      }

      table{
        width:100%;
        border-collapse:collapse;
        margin-top:20px;
      }

      table,
      th,
      td{
        border:1px solid #999;
      }

      th,
      td{
        padding:10px;
        text-align:center;
      }

      th{
        background:#16c47f;
        color:white;
      }

      </style>

      </head>

      <body>

      <h1>STOCKKU</h1>

      <h3>Laporan Stok Produk</h3>

      <p><b>Periode :</b> ${month}</p>

      <table>

      <tr>

      <th>No</th>

      <th>Produk</th>

      <th>Stok</th>

      <th>Status</th>

      </tr>

      ${products.map((item,index)=>`

      <tr>

      <td>${index+1}</td>

      <td>${item.name}</td>

      <td>${item.stock}</td>

      <td>${item.status}</td>

      </tr>

      `).join("")}

      </table>

      <br><br>

      <p>
      Dicetak pada :
      ${new Date().toLocaleDateString("id-ID")}
      </p>

      </body>

      </html>

    `);

    reportWindow.document.close();

    reportWindow.print();

  };

  return (

    <div className="reports-page">

      <div className="reports-card">

        <div className="reports-toolbar">

          <div className="filter-month">

            <label>Pilih Bulan</label>

            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >

              <option value={currentMonth}>
                {currentMonth}
              </option>

            </select>

          </div>

          <button
            className="print-btn"
            onClick={handlePrintReport}
          >

            <FaFilePdf />

            Cetak Laporan

          </button>

        </div>

      </div>

    </div>

  );

}

export default Reports;