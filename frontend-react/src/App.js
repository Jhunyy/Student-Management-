import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Ensure this matches your backend PORT exactly
const API_URL = 'http://localhost:5001/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    course: '', 
    allowance: '', 
    gpa: '' 
  });
  const [editingId, setEditingId] = useState(null);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (error) {
      console.error("Error: Backend server is likely offline.", error);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleChange = (e) => {
    // The 'name' attribute in HTML must match the keys in formData
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = editingId 
            ? await axios.put(`${API_URL}/${editingId}`, formData)
            : await axios.post(API_URL, formData);

        console.log("Success:", response.data);
        resetForm();
        fetchStudents();
    } catch (error) {
        // This will log the specific error from MongoDB (e.g., "Email already exists")
        console.error("Server Error Details:", error.response?.data);
        alert(`Error: ${error.response?.data?.message || "Check network connection"}`);
    }
};

  const resetForm = () => {
    setFormData({ name: '', email: '', course: '', allowance: '', gpa: '' });
    setEditingId(null);
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course,
      allowance: student.allowance,
      gpa: student.gpa
    });
    window.scrollTo(0, 0); // Scroll up to the form
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this student?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    }
  };

  return (
    <div className="container">
      <h1>Student Management</h1>
      
      <div className="form-container">
        <h2>{editingId ? 'Edit Student' : 'Add New Student'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
          </div>
          <div className="form-group">
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
          </div>
          <div className="form-group">
            <input name="course" value={formData.course} onChange={handleChange} placeholder="Course" required />
          </div>
          <div className="form-group">
            <input type="number" name="allowance" value={formData.allowance} onChange={handleChange} placeholder="Allowance" required />
          </div>
          <div className="form-group">
            <input type="number" step="0.01" name="gpa" value={formData.gpa} onChange={handleChange} placeholder="GPA" required />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              {editingId ? 'Update' : 'Add'} Student
            </button>
            {editingId && (
              <button type="button" className="btn-cancel" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Course</th><th>Allowance</th><th>GPA</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>${Number(s.allowance || 0).toFixed(2)}</td>
                <td>{Number(s.gpa || 0).toFixed(2)}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(s)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(s._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;