import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Shipment = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();

  const [form, setForm] = useState({
    order_id: orderId,
    date: "",
    source: "",
    destination: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    for (let field in form) {
      if (!form[field]) newErrors[field] = "This field is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await axios.post("http://localhost:8000/api/shipment", {
        ...form,
      });

      toast.success("Shipment created successfully");
      navigate("/"); // Navigate to home or another page
    } catch (error) {
      console.error("Error submitting shipment:", error);
      toast.error("Failed to create shipment");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create New Shipment
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {[
            { label: "Date", name: "date", type: "Date" },
            { label: "Source", name: "source", type: "text" },
            { label: "Destination", name: "destination", type: "text" },
          ].map(({ label, name, type }) => (
            <div key={name}>
              <label className="block text-gray-700 mb-1 font-medium">
                {label}
              </label>
              <input
                type={type}
                name={name}
                value={form[name]}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-400"
              />
              {errors[name] && (
                <p className="text-red-500 text-sm mt-1">{errors[name]}</p>
              )}
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700"
          >
            Submit Shipment
          </button>
        </form>
      </div>
    </div>
  );
};

export default Shipment;
