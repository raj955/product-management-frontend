import { useEffect, useState } from "react";
import ProductModal from "./components/ProductModal";
import ProductTable from "./components/ProductTable";
import api from "./api/axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const loadProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand">Product Management</span>
        <button
          className="btn btn-success"
          onClick={() => {
            setEditData(null);
            setShowModal(true);
          }}
        >
          + Add Product
        </button>
      </nav>

      <div className="container mt-4">
        <ProductTable
          data={products}
          onEdit={(row) => {
            setEditData(row);
            setShowModal(true);
          }}
          refresh={loadProducts}
        />
      </div>

      <ProductModal
        show={showModal}
        onClose={() => setShowModal(false)}
        refresh={loadProducts}
        editData={editData}
      />

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;