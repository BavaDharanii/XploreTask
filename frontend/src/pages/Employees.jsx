import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { UserCheck, UserX, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Employees = () => {
    const [employees, setEmployees] = useState([]);
    const [message, setMessage] = useState({ text: '', type: '' });
    const { user } = useAuth();

    const fetchEmployees = async () => {
        const { data } = await axios.get('http://localhost:5000/api/admin/employees', {
            headers: { Authorization: `Bearer ${user.token}` }
        });
        setEmployees(data);
    };

    useEffect(() => {
        fetchEmployees();
    }, [user]);

    const handleApprove = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/employees/${id}/approve`, {}, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setMessage({ text: 'Employee approved successfully!', type: 'success' });
            fetchEmployees();
        } catch (err) {
            setMessage({ text: 'Failed to approve employee.', type: 'error' });
        }
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    };

    const handleReject = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await axios.delete(`http://localhost:5000/api/admin/employees/${id}`, {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setMessage({ text: 'Employee removed.', type: 'success' });
                fetchEmployees();
            } catch (err) {
                setMessage({ text: 'Failed to remove employee.', type: 'error' });
            }
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold italic tracking-tight">Staff Management</h1>
                {message.text && (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`px-6 py-2 rounded-xl font-bold shadow-soft ${message.type === 'success' ? 'bg-black text-white' : 'bg-red-50 text-red-500 border border-red-100'}`}
                    >
                        {message.text}
                    </motion.div>
                )}
            </div>
            <div className="card overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-accent-light text-gray-400 font-medium">
                            <th className="py-4 font-bold">Name</th>
                            <th className="py-4 font-bold">Email</th>
                            <th className="py-4 font-bold">Status</th>
                            <th className="py-4 text-right font-bold">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-accent-light">
                        {employees.map((emp) => (
                            <motion.tr
                                key={emp._id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="group hover:bg-gray-50 transition-all font-medium py-4"
                            >
                                <td className="py-5 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-accent-light text-primary flex items-center justify-center rounded-xl">
                                        <User size={18} />
                                    </div>
                                    <span className="font-bold">{emp.name}</span>
                                </td>
                                <td className="py-5 text-gray-500">{emp.email}</td>
                                <td className="py-5">
                                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${emp.isApproved ? 'bg-primary text-white' : 'bg-accent-light text-accent-medium border border-gray-300'}`}>
                                        {emp.isApproved ? 'Approved' : 'Pending'}
                                    </span>
                                </td>
                                <td className="py-5 text-right">
                                    {!emp.isApproved && (
                                        <button onClick={() => handleApprove(emp._id)} className="bg-primary text-white p-2 rounded-lg mr-2 hover:bg-opacity-90">
                                            <UserCheck size={18} />
                                        </button>
                                    )}
                                    <button onClick={() => handleReject(emp._id)} className="bg-white border border-red-100 text-red-500 p-2 rounded-lg hover:bg-red-50">
                                        <UserX size={18} />
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Employees;
