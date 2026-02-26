import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";
import { toast } from "react-toastify";

export default function ProductModal({ show, onClose, refresh, editData }) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const [existingImages, setExistingImages] = useState([]);
  const [removedImages, setRemovedImages] = useState([]);

  useEffect(() => {
    if (editData) {
      setValue("product_name", editData.product_name);
      setValue("product_price", editData.product_price);
      setValue("product_description", editData.product_description);
      setExistingImages(editData.product_images || []);
      setRemovedImages([]);
    } else {
      reset();
      setExistingImages([]);
      setRemovedImages([]);
    }
  }, [editData, reset, setValue]);

  const removeExistingImage = (img) => {
    setExistingImages(existingImages.filter((i) => i !== img));
    setRemovedImages([...removedImages, img]);
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("product_name", data.product_name);
      formData.append("product_price", parseFloat(data.product_price));
      formData.append("product_description", data.product_description);

      removedImages.forEach((img) =>
        formData.append("removed_images[]", img)
      );

      if (data.product_images) {
        Array.from(data.product_images).forEach((file) =>
          formData.append("product_images[]", file)
        );
      }

      if (editData) {
        await api.post(`/products/${editData.id}`, formData);
        toast.success("Product updated successfully");
      } else {
        await api.post("/products", formData);
        toast.success("Product added successfully");
      }

      reset();
      refresh();
      onClose();
    } catch (error) {
      if (error.response?.data?.errors) {
        Object.values(error.response.data.errors)
          .flat()
          .forEach((err) => toast.error(err));
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  if (!show) return null;

  return (
    <div className="modal show fade d-block" style={{ background: "#00000070" }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">

          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">
              {editData ? "Edit Product" : "Add Product"}
            </h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="modal-body">

              {/* PRODUCT NAME */}
              <div className="mb-3">
                <label className="form-label">
                  Product Name <span className="text-danger">*</span>
                </label>
                <input
                  className="form-control"
                  {...register("product_name", {
                    required: "Product name is required",
                  })}
                />
                <small className="text-danger">
                  {errors.product_name?.message}
                </small>
              </div>

              {/* PRICE */}
              <div className="mb-3">
                <label className="form-label">
                  Product Price <span className="text-danger">*</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  {...register("product_price", {
                    required: "Product price is required",
                    min: { value: 0, message: "Price must be positive" },
                  })}
                />
                <small className="text-danger">
                  {errors.product_price?.message}
                </small>
              </div>

              {/* DESCRIPTION */}
              <div className="mb-3">
                <label className="form-label">
                  Product Description <span className="text-danger">*</span>
                </label>
                <textarea
                  className="form-control"
                  rows="3"
                  {...register("product_description", {
                    required: "Product description is required",
                  })}
                />
                <small className="text-danger">
                  {errors.product_description?.message}
                </small>
              </div>

              {/* EXISTING IMAGES */}
              {existingImages.length > 0 && (
                <div className="mb-3">
                  <label className="form-label">Existing Images</label>
                  <div>
                    {existingImages.map((img, i) => (
                      <div key={i} className="d-inline-block me-2 text-center">
                        <img
                          src={`http://127.0.0.1:8000/storage/${img}`}
                          width="70"
                          className="rounded mb-1"
                          alt=""
                        />
                        <button
                          type="button"
                          className="btn btn-sm btn-danger d-block w-100"
                          onClick={() => removeExistingImage(img)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* NEW IMAGES */}
              <div className="mb-3">
                <label className="form-label">
                  Product Images <span className="text-danger">*</span>
                </label>
                <input
                  type="file"
                  multiple
                  className="form-control"
                  {...register("product_images", {
                    required: !editData
                      ? "At least one image is required"
                      : false,
                  })}
                />
                <small className="text-muted">
                  You can upload multiple images (jpg, jpeg, png)
                </small>
                <br />
                <small className="text-danger">
                  {errors.product_images?.message}
                </small>
              </div>

            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button className="btn btn-success">
                Save
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}