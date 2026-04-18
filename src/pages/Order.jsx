import axios from "axios";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const Order = () => {
  const navigate = useNavigate();

  const { customerId } = useParams();

  const [formData, setFormData] = useState({
    id: null,
    customerId: customerId,
    productName: "",
    address: "",
    service: "",
    quantity: "",
    unit: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "quantity") {
      const num = Number(parseFloat(value));
      if (num < 1 || isNaN(num)) return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/order", {
        customer_id: customerId,
        product_name: formData.productName,
        address: formData.address,
        service: formData.service,
        quantity: formData.quantity,
        unit: formData.unit,
        status: "pending",
      });

      const orderId = response.data.id;

      if (orderId) {
        toast.success("Order placed successfully!");
        navigate(`/shipment/${orderId}`);
      } else {
        toast.error("Order ID not returned. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to place order");
      console.error("Order error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Place Your Order
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name
            </label>
            <input
              type="text"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
              placeholder="Enter product name"
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              required
              placeholder="Enter delivery address"
              className="w-full border px-4 py-2 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Service Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Service
            </label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Choose a service</option>
              <option value="delivery">Air Freight</option>
              <option value="storage">sea Freight</option>
              <option value="custom-clearing">Road Transport</option>
              <option value="freight-forwarding">Warehouse service</option>
            </select>
          </div>

          {/* Quantity and Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input
                type="number"
                name="quantity"
                min="1"
                value={formData.quantity}
                onChange={handleChange}
                required
                placeholder="Enter quantity"
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Unit (MKS)
              </label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                required
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select unit</option>
                <option value="meter">Meter (m)</option>
                <option value="kilogram">Kilogram (kg)</option>
                <option value="liter">Liter (L)</option>
                <option value="unknown">unknown</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-300 w-full sm:w-auto"
            >
              Submit Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Order;
