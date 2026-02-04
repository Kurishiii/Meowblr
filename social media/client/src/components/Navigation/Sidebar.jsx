import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <NavLink to="/" className="sidebar-link">
          <span className="sidebar-icon">🏠</span>
          <span>Feed</span>
        </NavLink>

        <NavLink to="/browse" className="sidebar-link">
          <span className="sidebar-icon">🔍</span>
          <span>Browse</span>
        </NavLink>

        <NavLink to={`/profile/${user?.username}`} className="sidebar-link">
          <span className="sidebar-icon">👤</span>
          <span>My Profile</span>
        </NavLink>

        <NavLink to="/customize" className="sidebar-link">
          <span className="sidebar-icon">🎨</span>
          <span>Customize</span>
        </NavLink>

        <NavLink to="/friends/requests" className="sidebar-link">
          <span className="sidebar-icon">👥</span>
          <span>Friends</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
