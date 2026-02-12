import { useState } from 'react';
import { Users, Calendar, LayoutDashboard } from 'lucide-react';
import EmployeeManager from './components/EmployeeManager';
import AttendanceManager from './components/AttendanceManager';

function App() {
  const [activeTab, setActiveTab] = useState('employees');

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white"><LayoutDashboard size={24} /></div>
          <h1 className="text-xl font-bold">HRMS Lite <span className="text-xs text-gray-500 font-normal ml-2">v1.0</span></h1>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button onClick={() => setActiveTab('employees')} className={`pb-3 px-4 flex items-center gap-2 font-medium border-b-2 transition ${activeTab === 'employees' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            <Users size={18} /> Employees
          </button>
          <button onClick={() => setActiveTab('attendance')} className={`pb-3 px-4 flex items-center gap-2 font-medium border-b-2 transition ${activeTab === 'attendance' ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            <Calendar size={18} /> Attendance
          </button>
        </div>

        <div className="transition-all duration-300">
          {activeTab === 'employees' ? <EmployeeManager /> : <AttendanceManager />}
        </div>
      </main>
    </div>
  );
}

export default App;