import { useState, useRef, useEffect } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaPlusCircle,
  
} from "react-icons/fa";

import { db } from "../firebase";
import {
  collection,
  addDoc,
  Timestamp,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { toast } from "react-toastify";

import "../styles/products.css";

function Products() {
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const searchRef = useRef(null);
  const [search, setSearch] = useState("");
const [form, setForm] = useState({
  name: "",
  category: "",
  price: "",
  stock: "",
  unit: "",
});

const saveActivity = async (action) => {

  try {

    await addDoc(collection(db, "activities"), {

      action,
      createdAt: Timestamp.now(),

    });

  } catch (error) {

    console.log(error);

  }

};

const handleChange = (e) => {

  setForm({
    ...form,
    [e.target.name]: e.target.value,
  });

};

const handleEdit = (product) => {
  setIsEdit(true);
  setSelectedId(product.id);

  setForm({
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
    unit: product.unit,
  });

  setShowModal(true);
};

const handleDelete = async (id, name) => {

  const confirmDelete = window.confirm(
    "Yakin ingin menghapus produk ini?"
  );

  if (!confirmDelete) return;

  try {

    await deleteDoc(doc(db, "products", id));

    await saveActivity(`Anda telah menghapus produk "${name}"`);

    await fetchProducts();

    toast.error("Produk berhasil dihapus!");

  } catch (error) {

    console.log(error);

  }

};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (isEdit) {

  try {

    const productRef = doc(db, "products", selectedId);

    await updateDoc(productRef, {
      name: form.name,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      unit: form.unit,
      updatedAt: Timestamp.now(),
    });

    await saveActivity(`Anda telah mengedit produk "${form.name}"`);

    await fetchProducts();

    toast.info("Produk berhasil diperbarui!");

  } catch (error) {

    console.log(error);

  }

} else {

    try {

      await addDoc(collection(db, "products"), {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock),
        unit: form.unit,
        updatedAt: Timestamp.now(),
      });

      await saveActivity(`Anda telah menambahkan produk "${form.name}"`);

      await fetchProducts();

      toast.success("Produk berhasil ditambahkan!");

    } catch (error) {

      console.log(error);

    }

  }

  setForm({
    name: "",
    category: "",
    price: "",
    stock: "",
    unit: "",
  });

  setSelectedId(null);
  setIsEdit(false);

  setShowModal(false);
};

useEffect(() => {

  fetchProducts();

}, []);

  const [filter, setFilter] = useState("Semua");

  const [products, setProducts] = useState([]);
const fetchProducts = async () => {

  try {

    const querySnapshot = await getDocs(
      collection(db, "products")
    );

    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setProducts(data);

  } catch (error) {

    console.log(error);

  }

};

  const statusStock = (stock) => {
    if (stock === 0) return "Habis";
    if (stock <= 5) return "Menipis";
    return "Aman";
  };

  const filteredProducts = products.filter((item) => {

    const cocokNama = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    if (!cocokNama) return false;

    if (filter === "Semua") return true;

    if (filter === "Menipis")
      return item.stock > 0 && item.stock <= 5;

    if (filter === "Habis")
      return item.stock === 0;

    return true;
   
    
  });

  return (
    <div className="products-page">

      {/* Header */}

<div className="products-header">

    <div></div>

</div>

      {/* Toolbar */}

<div className="toolbar">

    <div className="toolbar-left">

        <div className="search-product">
            <FaSearch />
            <input
                type="text"
                placeholder="Cari produk..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>

        <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
        >
            <option>Semua</option>
            <option>Menipis</option>
            <option>Habis</option>
        </select>

    </div>

    <div className="toolbar-right">

        <button
            className="add-btn"
            onClick={() => setShowModal(true)}
        >
            <FaPlus />
            Tambah Produk
        </button>

    </div>

</div>

      {/* Table */}

      <div className="table-card">

        <table>

          <thead>

            <tr>

              <th>Nama Produk</th>

              <th>Kategori</th>

              <th>Harga</th>

              <th>Stok</th>

              <th>Satuan</th>

              <th>Status</th>

              <th width="130">Aksi</th>

            </tr>

          </thead>

          <tbody>

            {filteredProducts.length > 0 ? (

              filteredProducts.map((item) => (

                <tr key={item.id}>

                  <td className="product-name">

                    {item.name}

                  </td>

                  <td>{item.category}</td>

                  <td>

                    Rp{" "}
                    {item.price.toLocaleString("id-ID")}

                  </td>

                  <td>{item.stock}</td>
                  <td>{item.unit}</td>

                  <td>

                    <span
                      className={`badge ${statusStock(item.stock).toLowerCase()}`}
                    >
                      {statusStock(item.stock)}
                    </span>

                  </td>

                  <td>
<div className="action-buttons">

  <button
    className="edit-btn"
    onClick={() => handleEdit(item)}
  >
    <FaEdit />
  </button>

  <button
    className="delete-btn"
    onClick={() => handleDelete(item.id, item.name)}
  >
    <FaTrash />
  </button>

</div>
</td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="6"
                  style={{
                    textAlign: "center",
                    padding: "30px",
                    color: "#94a3b8",
                  }}
                >

                  Produk tidak ditemukan.

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
{showModal && (
  <div className="modal-overlay">

    <div className="modal-box">

      <div className="modal-header">

        <h3>
  <FaPlusCircle />
  {isEdit ? "Edit Produk" : "Tambah Produk"}
</h3>

        <button
          className="close-btn"
          onClick={() => {
  setShowModal(false);
  setIsEdit(false);
  setSelectedId(null);

  setForm({
    name: "",
    category: "",
    price: "",
    stock: "",
    unit: "",
  });
}}
        >
          ×
        </button>

      </div>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Nama Produk</label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Masukkan nama produk"
            required
          />
        </div>

        <div className="form-group">
          <label>Kategori</label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Pilih kategori</option>
            <option>Sembako</option>
            <option>Minuman</option>
            <option>Makanan</option>
            <option>Kebutuhan Rumah</option>
          </select>
        </div>

        <div className="form-row">

          <div className="form-group">

            <label>Harga</label>

            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Rp"
            />

          </div>

          <div className="form-group">

            <label>Stok</label>

          <input
  type="number"
  name="stock"
  value={form.stock}
  onChange={handleChange}
  placeholder="0"
  required
/>

          </div>

        </div>
<div className="form-group">

  <label>Satuan</label>

  <select
    name="unit"
    value={form.unit}
    onChange={handleChange}
    required
  >
    <option value="">Pilih satuan</option>
    <option value="pcs">pcs</option>
    <option value="kg">kg</option>
    <option value="gram">gram</option>
    <option value="liter">liter</option>
    <option value="ml">ml</option>
    <option value="botol">botol</option>
    <option value="bungkus">bungkus</option>
    <option value="dus">dus</option>
    <option value="pack">pack</option>
  </select>

</div>
<button
  type="submit"
  className="save-btn"
>
  {isEdit ? "Simpan Perubahan" : "Simpan Produk"}
</button>

      </form>

    </div>

  </div>
)}
    </div>
  );
}

export default Products;