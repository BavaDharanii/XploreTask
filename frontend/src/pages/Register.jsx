import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, UserCircle } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(name, email, password, 'employee');
            navigate('/pending');
        } catch (err) {
            setError('Registration failed. Email might be taken.');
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
                    <div className="w-16 h-16 bg-primary text-white flex items-center justify-center font-bold text-4xl rounded-2xl mb-4">X</div>
                    <h1 className="text-3xl font-bold tracking-tight">Join Xplore</h1>
                    <p className="text-gray-500 mt-2">Create your employee account</p>
                </div>

                {error && <div className="bg-red-50 text-red-500 p-4 rounded-xl mb-6 text-sm flex items-center gap-2">⚠️ {error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            className="w-full"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Email Address</label>
                        <input
                            type="email"
                            className="w-full"
                            placeholder="name@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Password</label>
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
                    <button type="submit" className="w-full btn-primary h-12 text-lg font-semibold mt-4">
                        Register
                    </button>
                    <p className="text-center text-sm text-gray-500 mt-4">
                        Already have an account? <Link to="/login?role=employee" className="text-primary font-bold hover:underline">Login</Link>
                    </p>
                    <p className="text-center text-xs text-gray-300 mt-6 pt-6 border-t border-accent-light">
                        <Link to="/" className="hover:text-primary transition-colors">← Back to Portal Selection</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;
