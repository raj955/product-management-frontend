import { useEffect, useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import api from "../api/axios";
import { toast } from "react-toastify";
import DeleteConfirmModal from "./DeleteConfirmModal";

export default function ProductTable({ data, onEdit, refresh }) {
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    setFilteredData(
      data.filter((item) =>
        (
          item.product_name +
          item.product_price +
          item.product_description
        )
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [search, data]);

  const confirmDelete = async () => {
    try {
      await api.delete(`/products/${deleteId}`);
      toast.success("Product deleted successfully");
      refresh();
    } catch {
      toast.error("Failed to delete product");
    } finally {
      setShowDelete(false);
      setDeleteId(null);
    }
  };

  const columns = useMemo(() => [
    {
      name: "Product Name",
      selector: row => row.product_name,
      sortable: true,
      grow: 2,
    },
    {
      name: "Price",
      selector: row => row.product_price,
      sortable: true,
      right: true,
    },
    {
      name: "Description",
      selector: row => row.product_description,
      grow: 3,
      wrap: true,
    },
    {
      name: "Images",
      cell: row =>
        row.product_images?.map((img, i) => (
          <img
            key={i}
            src={`http://127.0.0.1:8000/storage/${img}`}
            alt=""
            width="35"
            className="me-1 rounded shadow-sm"
          />
        )),
    },
    {
      name: "Actions",
      cell: row => (
        <>
          <button
            className="btn btn-sm btn-outline-warning me-2"
            onClick={() => onEdit(row)}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => {
              setDeleteId(row.id);
              setShowDelete(true);
            }}
          >
            Delete
          </button>
        </>
      ),
    },
  ], [onEdit]);

  const customStyles = {
    headCells: {
      style: {
        fontWeight: "600",
        fontSize: "14px",
        backgroundColor: "#f8f9fa",
      },
    },
    rows: {
      style: {
        minHeight: "60px",
      },
    },
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Product List</h5>
        <input
          type="text"
          className="form-control w-25"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card-body">
        <DataTable
          columns={columns}
          data={filteredData}
          pagination
          highlightOnHover
          striped
          responsive
          customStyles={customStyles}
          noDataComponent="No products found"
        />
      </div>

      <DeleteConfirmModal
        show={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={confirmDelete}
        title="Delete Product"
        message="Are you sure you want to delete this product?"
      />
    </div>
  );
}