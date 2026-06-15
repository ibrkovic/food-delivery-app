import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        <img 
          src="/logo.png" 
          alt="Food Delivery Logo" 
          className={styles.logoImage}
        />
        Food Delivery
      </Link>
      
      <Link to="/cart" className={styles.navLink}>
        🛒 Košarica ({getTotalItems()})
      </Link>
      
      {currentUser && (
        <Link to="/orders" className={styles.navLink}>
          📦 Moje narudžbe
        </Link>
      )}
      
      <div className={styles.userSection}>
        {currentUser ? (
          <>
            <span className={styles.userName}>👤 {currentUser.name}</span>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              Odjava
            </button>
          </>
        ) : (
          <Link to="/login" className={styles.loginLink}>
            Prijava
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;