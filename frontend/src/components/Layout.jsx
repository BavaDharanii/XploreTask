import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="flex bg-[#fcfcfc] min-h-screen text-primary font-sans antialiased">
            <Sidebar />
            <div className="flex-1 ml-72 min-h-screen flex flex-col">
                <Navbar />
                <main className="p-10 flex-1 bg-[#fafafa]">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
