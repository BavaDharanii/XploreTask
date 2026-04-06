import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Clock, List, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="card flex items-center justify-between"
    >
        <div>
            <p className="text-gray-500 font-medium mb-1">{title}</p>
            <h3 className="text-3xl font-bold">{value}</h3>
        </div>
        <div className="w-14 h-14 bg-accent-light text-primary flex items-center justify-center rounded-2xl">
            {icon}
        </div>
    </motion.div>
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        const fetchStats = async () => {
            if (user?.role === 'admin') {
                const { data } = await axios.get('http://localhost:5000/api/admin/stats', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setStats(data);
            } else {
                const { data } = await axios.get('http://localhost:5000/api/tasks/employee', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setStats({
                    totalTasks: data.length,
                    completedTasks: data.filter(t => t.status === 'Completed').length,
                    pendingTasks: data.filter(t => t.status !== 'Completed').length
                });
            }
        };
        fetchStats();
    }, [user]);

    if (!stats) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Tasks" value={stats.totalTasks} icon={<List size={24} />} delay={0.1} />
                <StatCard title="Completed" value={stats.completedTasks} icon={<CheckCircle size={24} />} delay={0.2} />
                <StatCard title="Pending" value={stats.pendingTasks} icon={<Clock size={24} />} delay={0.3} />
                {user?.role === 'admin' && (
                    <StatCard title="Total Employees" value={stats.employees} icon={<Users size={24} />} delay={0.4} />
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="card">
                    <h4 className="text-lg font-bold mb-6">Task Progress Distribution</h4>
                    <div className="flex items-end gap-3 h-64 border-b border-accent-light pb-2">
                        <div className="flex-1 flex flex-col items-center gap-2">
                            <div className="w-full bg-accent-light rounded-t-lg transition-all" style={{ height: `${stats.totalTasks > 0 ? (stats.pendingTasks / stats.totalTasks) * 100 : 0}%`, minHeight: '10px' }}></div>
                            <span className="text-xs font-bold uppercase tracking-widest text-accent-medium opacity-50">Pending</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-2">
                            <div className="w-full bg-primary rounded-t-lg transition-all" style={{ height: `${stats.totalTasks > 0 ? (stats.completedTasks / stats.totalTasks) * 100 : 0}%`, minHeight: '10px' }}></div>
                            <span className="text-xs font-bold uppercase tracking-widest text-accent-medium opacity-50">Completed</span>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h4 className="text-lg font-bold mb-4 italic text-accent-medium">Quick Notes</h4>
                    <p className="text-gray-400 leading-relaxed">
                        Stay focused on your assignments. Admins can track real-time progress of all assigned work via this dashboard. Clear, concise, and professional management.
                    </p>
                    <div className="mt-8 pt-8 border-t border-accent-light flex gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                        <span className="text-sm font-medium text-gray-500">System Monitoring Active</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
