import React, { useEffect, useState } from "react";
import {
  FaUsers,
  FaBoxOpen,
  FaTruck,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";
import Customers from "../components/Customers";
import Users from "../components/Users";
import Orders from "../components/Orders";
import Shipments from "../components/Shipments";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [customersCount, setCustomersCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [shipmentsCount, setShipmentsCount] = useState(0);
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      window?.localStorage?.removeItem("token");
    } catch (error) {
      console.error("Failed to clear token from localStorage:", error);
    }
    navigate("/login");
  };

  useEffect(() => {
    try {
      const token = window?.localStorage?.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      axios
        .get("http://localhost:8000/api/customer", { headers })
        .then((res) => setCustomersCount(res.data.length))
        .catch((err) => console.error("Customer fetch error:", err));

      axios
        .get("http://localhost:8000/api/order", { headers })
        .then((res) => setOrdersCount(res.data.length))
        .catch((err) => console.error("Order fetch error:", err));

      axios
        .get("http://localhost:8000/api/shipment", { headers })
        .then((res) => setShipmentsCount(res.data.length))
        .catch((err) => console.error("Shipment fetch error:", err));
    } catch (error) {
      console.error("Error accessing localStorage or fetching data:", error);
    }
  }, [navigate]);

  const chartData = [
    { name: "Customers", value: customersCount },
    { name: "Orders", value: ordersCount },
    { name: "Shipments", value: shipmentsCount },
  ];

  const renderTable = () => {
    switch (activeTab) {
      case "customers":
        return <Customers />;
      case "users":
        return <Users />;
      case "orders":
        return <Orders />;
      case "shipments":
        return <Shipments />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="bg-gradient-to-b from-blue-800 to-blue-600 text-black w-64 p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center text-white">
          Admin Panel
        </h1>
        <nav className="flex flex-col space-y-4">
          <button
            onClick={() => setActiveTab("dashboard")}
            className="text-left p-2 hover:bg-blue-500 rounded"
          >
            <FaUserShield className="inline mr-2" /> Dashboard
          </button>
          <button
            onClick={() => setActiveTab("customers")}
            className="text-left p-2 hover:bg-blue-500 rounded"
          >
            <FaUsers className="inline mr-2" /> Customers
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className="text-left p-2 hover:bg-blue-500 rounded"
          >
            <FaBoxOpen className="inline mr-2" /> Orders
          </button>
          <button
            onClick={() => setActiveTab("shipments")}
            className="text-left p-2 hover:bg-blue-500 rounded"
          >
            <FaTruck className="inline mr-2" /> Shipments
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className="text-left p-2 hover:bg-blue-500 rounded"
          >
            <FaUserShield className="inline mr-2" /> Users
          </button>

          <button
            onClick={handleLogout}
            className="text-left p-2 hover:bg-blue-500 rounded"
          >
            <FaSignOutAlt className="inline mr-2" /> Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        {activeTab === "dashboard" && (
          <>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Welcome</h2>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow">
                <FaUsers className="text-4xl text-blue-500" />
                <h3 className="text-lg font-semibold mt-2">Customers</h3>
                <p className="text-2xl font-bold">{customersCount}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow">
                <FaBoxOpen className="text-4xl text-green-500" />
                <h3 className="text-lg font-semibold mt-2">Orders</h3>
                <p className="text-2xl font-bold">{ordersCount}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow">
                <FaTruck className="text-4xl text-yellow-500" />
                <h3 className="text-lg font-semibold mt-2">Shipments</h3>
                <p className="text-2xl font-bold">{shipmentsCount}</p>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {/* Bar Chart */}
              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-xl font-bold mb-4">Bar Chart Overview</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Pie Chart */}
              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-xl font-bold mb-4">Pie Chart Overview</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        <div className="mt-8">{renderTable()}</div>
      </main>
    </div>
  );
};

export default AdminDashboard;
