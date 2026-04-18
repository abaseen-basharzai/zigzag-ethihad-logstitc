/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import ReactModal from "react-modal";
import { toast } from "react-toastify";
import { customStyles } from "../utils/styles";
import DeleteModel from "../UI/DeleteModel";
import Orders from "./Orders";

ReactModal.setAppElement("#root");

function Shipments() {
  const [shipments, setShipments] = useState([]);
  const [editingShipmentId, setEditingShipmentId] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [shipmentToDelete, setShipmentToDelete] = useState(null);

  const statusOptions = ["Pending", "In Progress", "Delivered", "Canceled"];

  useEffect(() => {
    fetchShipments();
  }, []);

  const fetchShipments = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/shipment");
      setShipments(response.data);
    } catch (err) {
      toast.error("Failed to load shipments");
    }
  };

  const handleStatusChange = async (id) => {
    try {
      await axios.put(`http://127.0.0.1:8000/api/shipment/${id}`, {
        status: newStatus,
      });
      toast.success("Status updated successfully");
      setEditingShipmentId(null);
      fetchShipments();
    } catch (error) {
      toast.error("Failed to update status");
      console.error(error);
    }
  };

  const confirmDelete = (id) => {
    setShipmentToDelete(id);
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/shipments/${shipmentToDelete}`
      );
      toast.success("Shipment deleted");
      setShowModal(false);
      fetchShipments();
    } catch (error) {
      toast.error("Failed to delete shipment");
    }
  };

  return (
    <div className="p-4">
      <h3 className="text-2xl font-bold mb-4">Shipment Details</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow text-gray-700 rounded-lg">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Order ID</th>
              <th className="p-3">Date</th>
              <th className="p-3">Source</th>
              <th className="p-3">Destination</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shipments.length > 0 ? (
              shipments?.map((shipment) => (
                <tr key={shipment.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{shipment.id}</td>
                  <td className="p-3">{shipment.order_id}</td>
                  <td className="p-3">{shipment.date}</td>
                  <td className="p-3">{shipment.source}</td>
                  <td className="p-3">{shipment.destination}</td>
                  <td className="p-3">
                    {editingShipmentId === shipment.id ? (
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="border px-2 py-1 rounded w-full"
                      >
                        {statusOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span
                        className={`font-semibold ${
                          shipment.status === "Delivered"
                            ? "text-green-600"
                            : shipment.status === "Cancelled"
                              ? "text-red-600"
                              : "text-orange-500"
                        }`}
                      >
                        {shipment.status}
                      </span>
                    )}
                  </td>
                  <td className="p-3 flex gap-2">
                    {editingShipmentId === shipment.id ? (
                      <button
                        onClick={() => handleStatusChange(shipment.id)}
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingShipmentId(shipment.id);
                          setNewStatus(shipment.status);
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <FaEdit />
                      </button>
                    )}
                    <button
                      onClick={() => confirmDelete(shipment.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center p-4 text-gray-500">
                  No shipments found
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
      />{" "}
    </div>
  );
}

export default Shipments;
