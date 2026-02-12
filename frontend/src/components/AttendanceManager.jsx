import { useState, useEffect } from 'react';
import axios from 'axios';
import { CalendarCheck, CheckCircle, XCircle } from 'lucide-react';

const API_URL = 'https://hrms-backend-9bn3.onrender.com';

export default function AttendanceManager() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState('');
  const [attendance, setAttendance] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState('Present');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    if (selectedEmp) loadAttendance(selectedEmp);
  }, [selectedEmp]);

  const loadEmployees = async () => {
    try {
      const res = await axios.get(`${API_URL}/employees`);
      setEmployees(res.data);
      if(res.data.length > 0) setSelectedEmp(res.data[0].employee_id);
    } catch (err) { console.error(err); }
  };

  const loadAttendance = async (empId) => {
    try {
      const res = await axios.get(`${API_URL}/attendance/${empId}`);
      setAttendance(res.data);
    } catch (err) { console.error(err); }
  };

  const handleMark = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_URL}/attendance`, { employee_id: selectedEmp, date, status });
      loadAttendance(selectedEmp);
      alert("Attendance Marked!");
    } catch (err) { alert("Error marking attendance"); } 
    finally { setLoading(false); }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <CalendarCheck className="w-5 h-5 text-green-600" /> Mark Attendance
        </h2>
        <form onSubmit={handleMark} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
            <select value={selectedEmp} onChange={e => setSelectedEmp(e.target.value)} className="w-full p-2 border rounded">
              {employees.map(emp => <option key={emp.employee_id} value={emp.employee_id}>{emp.full_name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} className="w-full p-2 border rounded">
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>
          </div>
          <button disabled={loading} type="submit" className="bg-green-600 text-white p-2 rounded hover:bg-green-700 font-medium">
            {loading ? 'Saving...' : 'Mark Status'}
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-3">History</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {attendance.length === 0 ? <p className="text-gray-400 col-span-3">No records found.</p> : attendance.map((rec) => (
            <div key={rec._id} className="flex justify-between p-3 border rounded bg-gray-50">
              <span className="font-mono text-gray-700">{rec.date}</span>
              <span className={`px-2 py-1 text-xs font-bold rounded-full flex items-center gap-1 ${rec.status === 'Present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {rec.status === 'Present' ? <CheckCircle size={14}/> : <XCircle size={14}/>} {rec.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}