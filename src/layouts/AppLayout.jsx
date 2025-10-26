import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Sidebar from '../components/common/Sidebar';

const AppLayout = () => {
    // We no longer need useState for activePage
    // react-router-dom will handle active links.

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar /> {/* */}
            <div className="flex flex-1 overflow-hidden">
                <Sidebar /> {/* */}
                
                {/* */}
                <main className="flex-1 overflow-auto bg-gray-50 p-4 max-w-6xl mx-auto w-full">
                    {/* Outlet renders the protected page (e.g., HomePage) */}
                    <Outlet />
                </main>
            </div>
            <Footer /> {/* */}
        </div>
    );
};

export default AppLayout;