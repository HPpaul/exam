import { Outlet, Link, useNavigate } from 'react-router-dom';

const Layout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/' },
        { name: 'Product', path: '/products' },
        { name: 'Warehouse', path: '/warehouses' },
        { name: 'Transactions', path: '/transactions' },
        { name: 'Reports', path: '/reports' },
    ];

    return (
        <div>
            <nav className="navbar">
                <div className="nav-brand">SMS Admin</div>
                <ul className="nav-links">
                    {navItems.map((item) => (
                        <li key={item.name} className="nav-item">
                            <Link to={item.path} className="nav-link">
                                {item.name}
                            </Link>
                        </li>
                    ))}
                    <li className="nav-item">
                        <button onClick={handleLogout} className="logout-btn">
                            Logout
                        </button>
                    </li>
                </ul>
            </nav>
            <main className="main-container">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
