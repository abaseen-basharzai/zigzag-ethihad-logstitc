import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CustomerForm = () => {
  const navigate = useNavigate();
  const [isExistingCustomer, setIsExistingCustomer] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!customer.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(customer.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!customer.password) {
      newErrors.password = "Password is required";
    }

    if (!isExistingCustomer) {
      if (!customer.name) newErrors.name = "Name is required";
      if (!customer.phone) newErrors.phone = "Phone is required";
      else if (!/^07\d{0,8}$/.test(customer.phone)) {
        newErrors.phone = "Phone number is invalid";
      }
      if (!customer.address) newErrors.address = "Address is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (isExistingCustomer) {
        // Login check

        // const response = await axios.post(
        //   "http://localhost:8000/api/customer/login",
        //   {
        //     email: customer?.email,
        //     password: customer?.password,
        //   }
        // );

        const response = await fetch(
          "http://127.0.0.1:8000/api/customer/login",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              email: customer.email,
              password: customer.password,
            }),
          }
        );

        if (!response.ok) {
          toast.error("Invalid email or password");
          return;
        }

        const data = await response.json();
        toast.success("Login successful!");
        navigate(`/order/${data?.data?.id}`);
      } else {
        const response = await fetch("http://127.0.0.1:8000/api/customer", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            password: customer.password,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error("Server validation errors:", errorData);
          toast.error("Something went wrong. Please try again!");
          return;
        }

        const data = await response.json();
        toast.success("Customer Created Successfully.");
        navigate(`/order/${data?.data?.id}`);
      }
    } catch (error) {
      console.error("Request failed:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {isExistingCustomer ? "Customer Login" : "Customer Information"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {!isExistingCustomer && (
            <>
              <div>
                <label className="block mb-1 font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={customer.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-400"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block mb-1 font-medium text-gray-700">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={customer.phone}
                  minLength={10}
                  maxLength={10}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-400"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium text-gray-700">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-400"
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>
            </>
          )}

          <div className="md:col-span-2">
            <label className="block mb-1 font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={customer.email}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-400"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={customer.password}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-400"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div className="md:col-span-2 text-center mt-4">
            <p
              className="text-blue-500 cursor-pointer"
              onClick={() => setIsExistingCustomer(!isExistingCustomer)}
            >
              {isExistingCustomer
                ? "New customer? Register here"
                : "Already a customer? Login here"}
            </p>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 mt-4 rounded-xl font-semibold transition-all"
            >
              {isExistingCustomer ? "Login" : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerForm;
