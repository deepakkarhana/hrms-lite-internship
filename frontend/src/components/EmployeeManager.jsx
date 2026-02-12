import { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, UserPlus, Users } from 'lucide-react';

const API_URL = 'https://hrms-backend-9bn3.onrender.com';

export default function EmployeeManager() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ employee_id: '', full_name: '', email: '', department: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get(`${API_URL}/employees`);
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post(`${API_URL}/employees`, form);
      setForm({ employee_id: '', full_name: '', email: '', department: '' });
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.detail || 'Error adding employee');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (empId) => {
    if(!confirm("Are you sure?")) return;
    try {
      await axios.delete(`${API_URL}/employees/${empId}`);
      fetchEmployees();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Employee Form */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-4">
          <UserPlus className="w-5 h-5 text-blue-600" /> Add New Employee
        </h2>
        
        {error && <div className="mb-4 p-3 bg-red-50 text-red-700 rounded text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input required placeholder="ID (e.g. EMP01)" value={form.employee_id} onChange={e => setForm({...form, employee_id: e.target.value})} className="p-2 border rounded" />
          <input required placeholder="Full Name" value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} className="p-2 border rounded" />
          <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="p-2 border rounded" />
          <input required placeholder="Department" value={form.department} onChange={e => setForm({...form, department: e.target.value})} className="p-2 border rounded" />
          
          <button disabled={loading} type="submit" className="md:col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-medium">
            {loading ? 'Saving...' : 'Add Employee'}
          </button>
        </form>
      </div>

      {/* Employee List */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" /> Employee Directory
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm">
                <th className="p-3 border-b">ID</th>
                <th className="p-3 border-b">Name</th>
                <th className="p-3 border-b">Email</th>
                <th className="p-3 border-b">Dept</th>
                <th className="p-3 border-b">Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.employee_id} className="hover:bg-gray-50">
                  <td className="p-3 border-b font-medium">{emp.employee_id}</td>
                  <td className="p-3 border-b">{emp.full_name}</td>
                  <td className="p-3 border-b text-gray-500">{emp.email}</td>
                  <td className="p-3 border-b"><span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{emp.department}</span></td>
                  <td className="p-3 border-b">
                    <button onClick={() => handleDelete(emp.employee_id)} className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && <tr><td colSpan="5" className="p-4 text-center text-gray-400">No employees yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}