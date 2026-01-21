import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Navigation.css';

const Navigation = () => {
    const location = useLocation();
    const { user, searchQuery, setSearchQuery } = useApp();

    const navItems = [
        { path: '/', label: 'Dashboard', icon: '📊' },
        { path: '/courses', label: 'Courses', icon: '📚' },
        { path: '/my-learning', label: 'My Learning', icon: '🎓' },
        { path: '/profile', label: 'Profile', icon: '👤' },
    ];

    return (
        <nav className="navigation">
            <div className="container nav-container">
                <Link to="/" className="nav-brand">
                    <span className="brand-icon">🎯</span>
                    <span className="brand-text">LearnHub</span>
                </Link>

                <div className="nav-search">
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                    <span className="search-icon">🔍</span>
                </div>

                <ul className="nav-menu">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <Link
                                to={item.path}
                                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                            >
                                <span className="nav-icon">{item.icon}</span>
                                <span className="nav-label">{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="nav-user">
                    <div className="user-avatar">{user.avatar}</div>
                    <div className="user-info">
                        <div className="user-name">{user.name}</div>
                        <div className="user-role">{user.role}</div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
