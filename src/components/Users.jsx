import { useState, useEffect } from "react";
import axios from "axios";
import { FaPlusCircle, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import DeleteModel from "../UI/DeleteModel";

function Users() {
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async () => {
    const { name, email, password, confirmPassword } = newUser;

    if (!name || !email || !password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email format");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:8000/api/users", {
        name,
        email,
        password,
      });
      toast.success("User added successfully");
      setNewUser({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      fetchUsers();
    } catch (error) {
      console.error("Failed to add user", error);
      toast.error("Failed to add user");
    }
  };

  const handleDeleteUser = async () => {
    if (!userToDelete) return;
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/users/${userToDelete.id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Error deleting customer");
      }
      setUsers(users.filter((user) => user.id !== userToDelete.id));
      setShowModal(false);
      toast.success("User Deleted Succesfull.");
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h3 className="text-3xl font-bold mb-6 text-gray-800">User Accounts</h3>

      <div className="overflow-x-auto mb-8">
        <table className="min-w-full text-gray-700 border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="text-center p-4">
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-4">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="p-3">{user.id}</td>
                  <td className="p-3">{user.name}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash
                        onClick={() => {
                          setUserToDelete(user);
                          setShowModal(true);
                        }}
                      />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-gray-50 p-5 rounded-lg">
        <h4 className="text-xl font-semibold mb-4">Add New User</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            className="border px-4 py-2 rounded-md"
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="border px-4 py-2 rounded-md"
          />
          <input
            type="password"
            placeholder="Password"
            value={newUser.password}
            onChange={(e) =>
              setNewUser({ ...newUser, password: e.target.value })
            }
            className="border px-4 py-2 rounded-md"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={newUser.confirmPassword}
            onChange={(e) =>
              setNewUser({ ...newUser, confirmPassword: e.target.value })
            }
            className="border px-4 py-2 rounded-md"
          />
        </div>
        <button
          onClick={handleAddUser}
          className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700"
        >
          <FaPlusCircle className="inline mr-2" />
          Add User
        </button>
      </div>

      <DeleteModel
        handleDelete={handleDeleteUser}
        showModal={showModal}
        setShowModal={setShowModal}
      />
    </div>
  );
}

export default Users;
