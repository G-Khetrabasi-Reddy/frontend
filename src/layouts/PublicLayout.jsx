import { Outlet } from 'react-router-dom';

const PublicLayout = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            {/* Outlet renders the current route's element (e.g., LoginPage) */}
            <Outlet />
        </div>
    );
};

export default PublicLayout;