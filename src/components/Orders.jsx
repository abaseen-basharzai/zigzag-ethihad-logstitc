/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import ReactModal from "react-modal";
import DeleteModel from "../UI/DeleteModel";

// Set the app element for accessibility
ReactModal.setAppElement("#root");

// Custom modal styles

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/order");
      setOrders(response.data);

      console.log(response?.data);
    } catch (error) {
      toast.error("Failed to fetch orders");
      console.error(error);
    }
  };

  const confirmDelete = (id) => {
    setOrderToDelete(id);
    setShowModal(true);
  };

  const handleDelete = async () => {
    if (!orderToDelete) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/order/${orderToDelete}`);
      toast.success("Order deleted successfully");
      fetchOrders();
    } catch (error) {
      toast.error("Failed to delete order");
      console.error(error);
    } finally {
      setShowModal(false);
      setOrderToDelete(null);
    }
  };

  const handleStatusChange = async (id) => {
    try {
      await axios.put(`http://127.0.0.1:8000/api/order/${id}`, {
        status: newStatus,
      });
      toast.success("Status updated successfully");
      setEditingOrderId(null);
      fetchOrders();
    } catch (error) {
      toast.error("Failed to update status");
      console.error(error);
    }
  };

  return (
    <div className="p-4">
      <h3 className="text-2xl font-bold mb-4">Order List</h3>
      <div className="overflow-x-auto mt-14 ">
        <table className="min-w-full text-left text-gray-700 bg-white shadow rounded-lg">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Email</th>
              <th className="p-3">Item</th>
              <th className="p-3">Service</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders?.length > 0 ? (
              orders?.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="p-3">{order.id}</td>
                  <td className="p-3">{order?.customer?.name}</td>
                  <td className="p-3">{order?.customer?.email}</td>
                  <td className="p-3">{order.product_name}</td>
                  <td className="p-3">{order.service}</td>
                  {/* <td className="p-3">
                    {editingOrderId === order.id ? (
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="border px-2 py-1 rounded"
                      >
                        <option value="">Select Status</option>
                        <option value="pending">Pending</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    ) : (
                      <span
                        className={`font-semibold ${
                          order.status === "delivered"
                            ? "text-green-600"
                            : "text-orange-500"
                        }`}
                      >
                        {order.status}
                      </span>
                    )}
                  </td> */}
                  <td className="p-3 flex gap-2">
                    {/* {editingOrderId === order.id ? (
                      <button
                        onClick={() => handleStatusChange(order.id)}
                        className="bg-green-500 text-white px-3 py-1 rounded"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingOrderId(order.id);
                          setNewStatus(order.status);
                        }}
                        className="text-blue-600"
                      >
                        <FaEdit />
                      </button>
                    )} */}
                    <button
                      onClick={() => confirmDelete(order.id)}
                      className="text-red-600"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <DeleteModel
        handleDelete={handleDelete}
        showModal={showModal}
        setShowModal={setShowModal}
      />
    </div>
  );
};

export default Orders;
