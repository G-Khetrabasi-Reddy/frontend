import { Home, User, CreditCard, ArrowUp, UserCircle, LogOut, Mail } from "lucide-react"; // 1. Import Mail
import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Sidebar = () => {
    const { user, logout } = useAuth();
    
    // 2. Add an email for the mailto link
    const adminEmail = "admin.bank@simulation.com";

    const adminLinks = [
        { name: "Home", icon: <Home size={20} />, path: "/" },
        { name: "Customers", icon: <User size={20} />, path: "/admin/customers" },
        { name: "Accounts", icon: <CreditCard size={20} />, path: "/admin/accounts" },
        { name: "Transactions", icon: <ArrowUp size={20} />, path: "/admin/transactions" },
    ];

    const userLinks = [
        { name: "Home", icon: <Home size={20} />, path: "/" },
        { name: "My Accounts", icon: <CreditCard size={20} />, path: "/accounts" },
        { name: "Transactions", icon: <ArrowUp size={20} />, path: "/transactions" },
        { name: "Profile", icon: <UserCircle size={20} />, path: "/profile" },
        // 3. Add the "Contact Admin" link
        { 
          name: "Contact Admin", 
          icon: <Mail size={20} />, 
          path: `mailto:${adminEmail}?subject=Support Query`,
          isExternal: true // Flag to render as <a> tag
        },
    ];

    const menuItems = user?.role === 'ADMIN' ? adminLinks : userLinks;
    
    // Style for active NavLink
    const getLinkClass = ({ isActive }) =>
      `flex items-center gap-2 w-full text-left px-3 py-2 rounded-md transition ${
        isActive
          ? "bg-blue-50 text-blue-600 font-medium"
          : "text-gray-700 hover:bg-gray-100"
      }`;
      
    // Style for regular <a> tag
    const externalLinkClass = "flex items-center gap-2 w-full text-left px-3 py-2 rounded-md transition text-gray-700 hover:bg-gray-100";

    return (
        <aside className="w-56 bg-white border-r flex flex-col justify-between py-4 px-2 min-h-0">
            <ul className="space-y-2">
                {menuItems.map((item) => (
                    <li key={item.name}>
                        {/* 4. Conditionally render <a> or <NavLink> */}
                        {item.isExternal ? (
                            <a
                              href={item.path}
                              className={externalLinkClass}
                              target="_blank" // Open in new tab (good for mailto)
                              rel="noopener noreferrer"
                            >
                                {item.icon}
                                <span className="truncate">{item.name}</span>
                            </a>
                        ) : (
                            <NavLink to={item.path} className={getLinkClass} end>
                                {item.icon}
                                <span className="truncate">{item.name}</span>
                            </NavLink>
                        )}
                    </li>
                ))}
            </ul>

            {/* User Info & Logout */}
            <div className="border-t pt-3 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600 px-3">
                    <UserCircle size={32} />
                    <div className="truncate">
                        <p className="font-medium text-gray-800 truncate">{user?.name || 'User'}</p>
                        <p className="text-gray-500 text-xs truncate">{user?.role}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex items-center gap-2 w-full text-left text-red-600 hover:bg-red-50 px-3 py-2 rounded-md transition"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;