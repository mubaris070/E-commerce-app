import axios from 'axios'
import React, { useEffect, useState } from 'react'
import AdminLayout from './Adminnavbar'
import styles from './Adminuser.module.css'

function Adminuser() {
  const [users, setUsers] = useState([])

  // Fetch users on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5001/users")
        setUsers(res.data)
      } catch (err) {
        console.log("Error fetching users:", err)
      }
    }
    fetchUsers()
  }, [])

  // Toggle status
  const toggleStatus = async (id) => {
    const user = users.find(u => u.id === id)
    const newStatus = user.status === "Active" ? "Inactive" : "Active"

    // Update UI immediately
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: newStatus } : u))

    // Update backend
    try {
      await axios.patch(`http://localhost:5001/users/${id}`, { status: newStatus })
    } catch (err) {
      console.log("Error updating status:", err)
    }
  }

  // Delete user
  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/users/${id}`)
      setUsers(prev => prev.filter(u => u.id !== id))
    } catch (err) {
      console.log("Error deleting user:", err)
    }
  }

  return (
    <>
      <AdminLayout />
      <div className={styles.container}>
        <h2 className={styles.heading}>All Users</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Email</th>
              <th>Name</th>
              <th>Orders</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length ? (
              users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.email}</td>
                  <td>{user.username || "N/A"}</td>
                  <td>{user.orders?.length || 0}</td>
                  <td>{user.status}</td>
                  <td>
                    <button
                      className={user.status === "Active" ? styles.activate : styles.deactivate}
                      onClick={() => toggleStatus(user.id)}
                    >
                      {user.status === "Active" ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      className={styles.delete}
                      onClick={() => deleteUser(user.id)}
                      style={{ marginLeft: "10px" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No Users Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Adminuser
