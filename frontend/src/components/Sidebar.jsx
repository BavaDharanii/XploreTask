import { LayoutDashboard, Users, CheckSquare, LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isAdmin = user && user.role === 'admin';

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
        { icon: <CheckSquare size={20} />, label: 'Tasks', path: '/dashboard/tasks' },
    ];

    if (isAdmin) {
        menuItems.splice(1, 0, { icon: <Users size={20} />, label: 'Employees', path: '/dashboard/employees' });
    }

    return (
        <div className="w-72 bg-[#0a0a0a] text-white min-h-screen p-8 fixed shadow-[10px_0_30px_rgba(0,0,0,0.1)] flex flex-col z-20 border-r border-white/5">
            <div className="flex items-center gap-4 mb-16 px-2">
                <div className="w-12 h-12 bg-white text-black flex items-center justify-center font-bold text-3xl rounded-2xl shadow-glow transition-transform hover:rotate-6 cursor-pointer">X</div>
                <div className="flex flex-col">
                    <h1 className="text-2xl font-black tracking-tighter">XPLORE</h1>
                    <span className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase">Management Hub</span>
                </div>
            </div>

            <nav className="flex-1 space-y-3">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        className={({ isActive }) => 
                            `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group
                            ${isActive 
                                ? 'bg-white text-black shadow-[0_10px_20px_rgba(255,255,255,0.1)] font-bold scale-105' 
                                : 'text-gray-400 hover:text-white hover:bg-white/5'}`
                        }
                    >
                        <div className={`transition-transform duration-300 group-hover:scale-110`}>
                            {item.icon}
                        </div>
                        <span className="tracking-wide">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto pt-8 border-t border-white/5">
                <button 
                    onClick={handleLogout} 
                    className="flex items-center gap-4 px-5 py-4 rounded-2xl text-gray-400 hover:text-white hover:bg-red-500/10 transition-all w-full group"
                >
                    <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                    <span className="font-medium tracking-wide">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
