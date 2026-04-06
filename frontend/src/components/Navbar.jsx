import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Bell, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { user } = useAuth();
    const [showNotifications, setShowNotifications] = useState(false);

    const adminNotifications = [
        { id: 1, text: "2 New employees pending approval", icon: <User size={16} />, time: "5m ago" },
        { id: 2, text: "Critical task 'Server Migration' is overdue", icon: <AlertTriangle size={16} className="text-red-500" />, time: "1h ago" },
        { id: 3, text: "Monthly report generated", icon: <CheckCircle2 size={16} className="text-green-500" />, time: "2h ago" },
    ];

    const employeeNotifications = [
        { id: 1, text: "New task assigned: 'Update API Docs'", icon: <Clock size={16} />, time: "10m ago" },
        { id: 2, text: "Task 'UI Fixes' marked as Completed", icon: <CheckCircle2 size={16} className="text-green-500" />, time: "4h ago" },
    ];

    const notifications = user?.role === 'admin' ? adminNotifications : employeeNotifications;

    return (
        <header className="h-20 bg-white border-b border-accent-light px-8 flex items-center justify-between sticky top-0 z-10">
            <div className="flex flex-col">
                <h2 className="text-xl font-bold text-primary italic tracking-tight">Welcome, {user?.name}</h2>
                <p className="text-sm text-accent-medium opacity-70">
                    {user?.role === 'admin' ? 'Administrator' : 'Employee'}
                </p>
            </div>

            <div className="flex items-center gap-6">
                <div className="relative">
                    <button 
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={`p-2.5 rounded-xl transition-all relative ${showNotifications ? 'bg-primary text-white shadow-lg' : 'text-accent-medium hover:bg-accent-light'}`}
                    >
                        <Bell size={22} />
                        <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
                    </button>

                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                                className="absolute right-0 mt-3 w-80 bg-white border border-accent-light rounded-2xl shadow-2xl overflow-hidden z-50 text-left"
                            >
                                <div className="p-4 border-b border-accent-light flex justify-between items-center bg-gray-50/50">
                                    <h3 className="font-bold">Notifications</h3>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary opacity-50">Newest First</span>
                                </div>
                                <div className="max-h-96 overflow-y-auto">
                                    {notifications.map(notif => (
                                        <div key={notif.id} className="p-4 hover:bg-gray-50 border-b border-accent-light last:border-0 cursor-pointer transition-colors">
                                            <div className="flex gap-4">
                                                <div className="w-8 h-8 bg-accent-light rounded-lg flex items-center justify-center shrink-0">
                                                    {notif.icon}
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <p className="text-sm font-medium leading-tight">{notif.text}</p>
                                                    <span className="text-[10px] text-gray-400 font-bold">{notif.time.toUpperCase()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full py-3 text-xs font-bold text-center text-primary hover:bg-gray-50 transition-colors">
                                    View All Notifications
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                
                <div className="flex items-center gap-3 bg-accent-light px-4 py-2 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-default">
                    <div className="w-8 h-8 bg-primary text-white flex items-center justify-center rounded-lg shadow-inner">
                        <User size={18} />
                    </div>
                    <span className="font-bold text-sm tracking-tight">{user?.email}</span>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
