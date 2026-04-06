import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '', assignedTo: '', priority: 'Medium', deadline: '' });
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterPriority, setFilterPriority] = useState('All');
    const { user } = useAuth();

    const fetchTasks = async () => {
        const url = user.role === 'admin' ? 'http://localhost:5000/api/tasks/admin' : 'http://localhost:5000/api/tasks/employee';
        const { data } = await axios.get(url, { headers: { Authorization: `Bearer ${user.token}` } });
        setTasks(data);
    };

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             task.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All' || task.status === filterStatus;
        const matchesPriority = filterPriority === 'All' || task.priority === filterPriority;
        return matchesSearch && matchesStatus && matchesPriority;
    });

    const fetchEmployees = async () => {
        if (user.role === 'admin') {
            const { data } = await axios.get('http://localhost:5000/api/admin/employees', { headers: { Authorization: `Bearer ${user.token}` } });
            setEmployees(data);
        }
    };

    useEffect(() => {
        fetchTasks();
        fetchEmployees();
    }, [user]);

    const handleCreate = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:5000/api/tasks/admin', formData, { headers: { Authorization: `Bearer ${user.token}` } });
        setShowModal(false);
        fetchTasks();
    };

    const handleStatusUpdate = async (id, status) => {
        await axios.put(`http://localhost:5000/api/tasks/${id}/status`, { status }, { headers: { Authorization: `Bearer ${user.token}` } });
        fetchTasks();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this task?')) {
            await axios.delete(`http://localhost:5000/api/tasks/${id}`, { headers: { Authorization: `Bearer ${user.token}` } });
            fetchTasks();
        }
    };

    const getPriorityIcon = (p) => {
        if (p === 'High') return <AlertCircle size={16} className="text-red-500" />;
        if (p === 'Medium') return <Clock size={16} className="text-yellow-500" />;
        return <CheckCircle size={16} className="text-green-500" />;
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Task Management</h1>
                {user.role === 'admin' && (
                    <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
                        <Plus size={20} /> New Task
                    </button>
                )}
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-6 rounded-3xl border border-accent-light shadow-soft">
                <div className="flex-1 w-full md:w-auto relative">
                    <input
                        type="text"
                        placeholder="Search tasks by title or description..."
                        className="w-full pl-12 h-12 bg-[#f9f9f9] border-none focus:ring-1 focus:ring-primary rounded-2xl font-medium"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <Plus size={20} className="rotate-45" /> 
                    </div>
                </div>
                <div className="flex gap-4 w-full md:w-auto overflow-x-auto">
                    <select
                        className="h-12 bg-[#f9f9f9] border-none font-bold text-xs uppercase tracking-widest px-6 rounded-2xl cursor-pointer"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                    <select
                        className="h-12 bg-[#f9f9f9] border-none font-bold text-xs uppercase tracking-widest px-6 rounded-2xl cursor-pointer"
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                    >
                        <option value="All">All Priorities</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {filteredTasks.map((task) => (
                        <motion.div
                            key={task._id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="card relative flex flex-col justify-between h-full hover:shadow-lg transition-all"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className={`px-4 py-1 text-xs font-bold rounded-full ${task.status === 'Completed' ? 'bg-primary text-white' : 'bg-accent-light text-primary'}`}>
                                        {task.status.toUpperCase()}
                                    </span>
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-accent-medium opacity-60">
                                        {getPriorityIcon(task.priority)} {task.priority.toUpperCase()}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold mb-2">{task.title}</h3>
                                <p className="text-gray-500 text-sm mb-4 line-clamp-3 leading-relaxed">{task.description}</p>
                            </div>

                            <div className="mt-6">
                                <div className="flex items-center justify-between text-xs font-bold text-gray-400 border-t border-accent-light pt-6 mb-4">
                                    <span>DEADLINE: {new Date(task.deadline).toLocaleDateString()}</span>
                                    <span>{user.role === 'admin' ? `TO: ${task.assignedTo?.name}` : `FROM: ${task.createdBy?.name}`}</span>
                                </div>

                                {user.role === 'employee' ? (
                                    <select
                                        value={task.status}
                                        onChange={(e) => handleStatusUpdate(task._id, e.target.value)}
                                        className="w-full text-sm font-bold uppercase tracking-widest bg-accent-light py-3 rounded-2xl hover:bg-white hover:border-primary transition-all cursor-pointer"
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                ) : (
                                    <button onClick={() => handleDelete(task._id)} className="w-full flex items-center justify-center gap-2 py-3 text-red-500 font-bold hover:bg-red-50 rounded-2xl border border-transparent hover:border-red-100 transition-all">
                                        <Trash size={18} /> Delete Task
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {tasks.length === 0 && (
                <div className="text-center py-20 bg-white border border-dashed border-accent-light rounded-3xl">
                    <AlertCircle size={48} className="mx-auto text-accent-light mb-4" />
                    <p className="text-gray-400 text-lg">No tasks found. Get started by creating your first task.</p>
                </div>
            )}

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 transition-all">
                    <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-lg">
                        <h2 className="text-2xl font-bold mb-8 italic tracking-tight">Create New Assignment</h2>
                        <form onSubmit={handleCreate} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Title</label>
                                <input type="text" className="w-full" onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Description</label>
                                <textarea className="w-full h-32" onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Assign To</label>
                                    <select className="w-full" onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })} required>
                                        <option value="">Select Employee</option>
                                        {employees.map(e => (
                                            <option key={e._id} value={e._id} disabled={!e.isApproved}>
                                                {e.name} {e.isApproved ? '(Approved)' : '(Pending Approval)'}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Priority</label>
                                    <select className="w-full" onChange={(e) => setFormData({ ...formData, priority: e.target.value })}>
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Deadline</label>
                                <input type="date" className="w-full" onChange={(e) => setFormData({ ...formData, deadline: e.target.value })} required />
                            </div>
                            <div className="flex justify-end gap-3 pt-6 border-t border-accent-light mt-8">
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                                <button type="submit" className="btn-primary">Assign Task</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Tasks;
