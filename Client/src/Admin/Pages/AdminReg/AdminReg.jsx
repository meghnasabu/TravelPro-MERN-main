import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

const AdminReg = () => {
  const [admins, setAdmins] = useState([]);

  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  const [editId, setEditId] = useState(null);

  // LOAD ADMINS
  const loadAdmins = async () => {
    try {
      const res = await axios.get(`${API}/admin`);
      setAdmins(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const clearForm = () => {
    setAdminName("");
    setAdminEmail("");
    setAdminPassword("");
    setEditId(null);
  };

  // INSERT + UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    // REGEX
    const nameRegex = /^[A-Za-z\s]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    // VALIDATION
    if (!nameRegex.test(adminName)) {
      alert("Name must contain only letters and minimum 3 characters");
      return;
    }

    if (!emailRegex.test(adminEmail)) {
      alert("Enter valid email");
      return;
    }

    if (!editId) {   // ⭐ password required only on insert
      if (!passwordRegex.test(adminPassword)) {
        alert("Password must be 6+ characters with letter & number");
        return;
      }
    }

    try {
      if (editId) {
        await axios.put(`${API}/admin/${editId}`, {
          adminName,
          adminEmail,
          adminPassword,
        });

        alert("Admin Updated Successfully");
      } else {
        await axios.post(`${API}/admin`, {
          adminName,
          adminEmail,
          adminPassword,
        });

        alert("Admin Inserted Successfully");
      }

      clearForm();
      loadAdmins();

    } catch (err) {
      console.error(err);
      alert("Operation Failed");
    }
  };

  // EDIT
  const handleEdit = (admin) => {
    setEditId(admin._id);
    setAdminName(admin.adminName);
    setAdminEmail(admin.adminEmail);
    setAdminPassword(""); // password not returned from backend
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/admin/${id}`);
      alert("Admin deleted");
      loadAdmins();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Admin CRUD</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Name"
            value={adminName}
            onChange={(e) => setAdminName(e.target.value.replace(/[^A-Za-z\s]/g, ''))}
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
          />
        </div>

        <button type="submit">
          {editId ? "Update" : "Insert"}
        </button>

        {editId && (
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        )}
      </form>

      <hr />

      <h3>Admin List</h3>

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((admin) => (
            <tr key={admin._id}>
              <td>{admin.adminName}</td>
              <td>{admin.adminEmail}</td>
              <td>
                <button onClick={() => handleEdit(admin)}>Edit</button>
                <button onClick={() => handleDelete(admin._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminReg;