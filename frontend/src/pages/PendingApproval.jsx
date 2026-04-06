import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Clock } from 'lucide-react';

const PendingApproval = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen items-center justify-center bg-[#fcfcfc] px-4">
            <div className="w-full max-w-lg bg-white border border-accent-light rounded-3xl shadow-soft p-12 text-center">
                <div className="w-24 h-24 bg-accent-light text-primary flex items-center justify-center rounded-3xl mx-auto mb-8">
                    <Clock size={48} />
                </div>
                <h1 className="text-3xl font-bold tracking-tight mb-4 text-primary">Pending Approval</h1>
                <p className="text-gray-500 mb-10 text-lg leading-relaxed">
                    Your account has been successfully registered! Access to the dashboard is currently restricted while an administrator reviews your application.
                </p>
                <div className="flex flex-col gap-4">
                    <div className="bg-accent-light p-4 rounded-2xl text-primary font-medium">
                        Expected turnaround: 24-48 hours
                    </div>
                </div>
                <button onClick={handleLogout} className="btn-primary w-full mt-10 h-12 text-lg">
                    Return to Login
                </button>
            </div>
        </div>
    );
};

export default PendingApproval;
