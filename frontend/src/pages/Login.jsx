import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, UserCircle } from 'lucide-react';

const Login = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const selectedRole = queryParams.get('role') || 'employee';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const user = await login(email, password);
            if (user.role !== selectedRole) {
                setError(`Access denied. Please login with a valid ${selectedRole} account.`);
                setLoading(false);
                return;
            }
            navigate('/dashboard');
        } catch (err) {
            const errorMessage = err.response ? (err.response.data?.message || 'Invalid email or password') : 'Unable to reach the server. Please ensure the database is running.';
            setError(errorMessage);
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-[#f8f9fa] px-4 font-sans antialiased">
            <div className="w-full max-w-md bg-white border border-accent-light rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-12 relative overflow-hidden">
                <Link to="/" className="absolute top-8 left-8 text-gray-400 hover:text-primary transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest group">
                    <UserCircle size={16} className="group-hover:scale-110 transition-transform" />
                    Back to Home
                </Link>
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-16 bg-primary text-white flex items-center justify-center font-bold text-4xl rounded-2xl mb-4 shadow-xl">X</div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        {selectedRole === 'admin' ? 'Admin Login' : 'Employee Login'}
                    </h1>
                    <p className="text-gray-500 mt-2 flex items-center gap-2">
                        {selectedRole === 'admin' ? <ShieldCheck size={18} /> : <UserCircle size={18} />}
                        Secure portal access
                    </p>
                </div>

                {error && <div className="bg-red-50 text-red-500 p-4 rounded-xl mb-6 text-sm flex items-center gap-2">⚠️ {error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <input
                            type="email"
                            className="w-full"
                            placeholder="name@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="relative">
                        <label className="block text-sm font-medium mb-2 text-gray-700">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="w-full pr-12 focus:ring-2 focus:ring-black/5"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-black transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className={`w-full btn-primary h-12 text-lg font-semibold mt-4 flex items-center justify-center gap-3 ${loading ? 'opacity-80 cursor-not-allowed' : ''}`}
                    >
                        {loading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Processing...
                            </>
                        ) : 'Login'}
                    </button>
                    {selectedRole === 'employee' && (
                        <p className="text-center text-sm text-gray-400 mt-6">
                            Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Sign up</Link>
                        </p>
                    )}
                    <p className="text-center text-xs text-gray-300 mt-6 pt-6 border-t border-accent-light">
                        <Link to="/" className="hover:text-primary transition-colors">← Back to Portal Selection</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
