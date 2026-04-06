import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#fcfcfc] flex flex-col items-center justify-center p-6">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <div className="w-20 h-20 bg-primary text-white flex items-center justify-center font-bold text-5xl rounded-3xl mx-auto mb-6 shadow-2xl">X</div>
                <h1 className="text-5xl font-extrabold tracking-tight text-primary mb-4 italic">Xplore</h1>
                <p className="text-gray-500 text-xl font-medium">Select your portal to continue</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                {/* Admin Portal Option */}
                <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate('/login?role=admin')}
                    className="group card cursor-pointer transition-all hover:border-primary border-2 border-transparent p-10 flex flex-col items-center text-center"
                >
                    <div className="w-20 h-20 bg-accent-light text-primary flex items-center justify-center rounded-3xl mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                        <ShieldCheck size={40} />
                    </div>
                    <h2 className="text-2xl font-bold mb-3">Admin Portal</h2>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Access command center to manage employees, assign tasks, and monitor global progress.
                    </p>
                    <div className="mt-auto flex items-center gap-2 font-bold text-primary opacity-0 group-hover:opacity-100 transition-all">
                        Login as Admin <ArrowRight size={20} />
                    </div>
                </motion.div>

                {/* Employee Portal Option */}
                <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate('/login?role=employee')}
                    className="group card cursor-pointer transition-all hover:border-primary border-2 border-transparent p-10 flex flex-col items-center text-center"
                >
                    <div className="w-20 h-20 bg-accent-light text-primary flex items-center justify-center rounded-3xl mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                        <UserCircle size={40} />
                    </div>
                    <h2 className="text-2xl font-bold mb-3">Employee Portal</h2>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        View assigned tasks, update work status, and collaborate with your team efficiently.
                    </p>
                    <div className="mt-auto flex items-center gap-2 font-bold text-primary opacity-0 group-hover:opacity-100 transition-all">
                        Login / Register <ArrowRight size={20} />
                    </div>
                </motion.div>
            </div>

            <footer className="mt-20 text-gray-400 font-medium text-sm">
                &copy; 2026 Xplore Professional Systems. All rights reserved.
            </footer>
        </div>
    );
};

export default Landing;
