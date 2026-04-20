import { NavLink } from 'react-router-dom';
import { FaHome, FaList, FaPlus, FaChartBar, FaWallet } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-3xl font-bold">Financify</div>
          <p className="text-blue-100 text-sm hidden md:block">
            Understand • Track • Control
          </p>
        </div>

        <div className="flex gap-2 md:gap-8 text-lg">
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => 
              `flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-blue-600 transition text-white ${isActive ? 'bg-blue-800' : ''}`
            }
          >
            <FaHome /> Dashboard
          </NavLink>

          <NavLink 
            to="/transactions" 
            className={({ isActive }) => 
              `flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-blue-600 transition text-white ${isActive ? 'bg-blue-800' : ''}`
            }
          >
            <FaList /> Transactions
          </NavLink>

          <NavLink 
            to="/transactions/new" 
            className={({ isActive }) => 
              `flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-blue-600 transition text-white ${isActive ? 'bg-blue-800' : ''}`
            }
          >
            <FaPlus /> Add
          </NavLink>

          <NavLink 
            to="/budget" 
            className={({ isActive }) => 
              `flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-blue-600 transition text-white ${isActive ? 'bg-blue-800' : ''}`
            }
          >
            <FaWallet /> Budget
          </NavLink>

          <NavLink 
            to="/analytics" 
            className={({ isActive }) => 
              `flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-blue-600 transition text-white ${isActive ? 'bg-blue-800' : ''}`
            }
          >
            <FaChartBar /> Analytics
          </NavLink>
        </div>
      </div>
    </nav>
  );
}