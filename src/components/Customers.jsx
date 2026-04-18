import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import DeleteModel from "../UI/DeleteModel";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false); // State to control modal visibility
  const [customerToDelete, setCustomerToDelete] = useState(null); // Customer to delete

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/customer");
        if (!response.ok) {
          throw new Error("Error fetching customers");
        }
        const data = await response.json();
        setCustomers(data);
      } catch (error) {
        console.error("Error fetching customers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const handleDelete = async () => {
    if (!customerToDelete) return;
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/customer/${customerToDelete.id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Error deleting customer");
      }
      setCustomers(
        customers.filter((customer) => customer.id !== customerToDelete.id)
      );
      setShowModal(false);
      toast.success("Customer Deleted Succesfull.");
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  return (
    <div>
      <h3 className="text-2xl font-bold mb-4">Customer List</h3>
      <div className="overflow-x-auto">
        {loading ? (
          <div>Loading...</div>
        ) : (
          <table className="min-w-full text-gray-700">
            <thead>
              <tr>
                <th className="p-2 text-left">ID</th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Phone</th>
                <th className="p-2 text-left">Address</th>
                <th className="p-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {customers.length > 0 ? (
                customers.map((customer) => (
                  <tr key={customer.id}>
                    <td className="p-2">{customer.id}</td>
                    <td className="p-2">{customer.name}</td>
                    <td className="p-2">{customer.email}</td>
                    <td className="p-2">{customer.phone}</td>
                    <td className="p-2">{customer.address}</td>
                    <td className="p-2 cursor-pointer">
                      <FaTrash
                        color="red"
                        onClick={() => {
                          setCustomerToDelete(customer); // Set the customer to delete
                          setShowModal(true); // Show the delete confirmation modal
                        }}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-2 text-center">
                    No customers found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
      <DeleteModel
        handleDelete={handleDelete}
        showModal={showModal}
        setShowModal={setShowModal}
      />
    </div>
  );
}

export default Customers;
