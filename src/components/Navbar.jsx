import { Link } from "react-router-dom";
import styles from "../styles/Navbar.module.css";
import logo from "../assets/logo.png"; // ✅ correct way

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <img
          src={logo}
          alt="Dairy Deliv Logo"
          className={styles.logoImg}
        />
        <span>Dairy Deliv</span>
      </div>

      <div className={styles.links}>
        <Link to="/login">Login</Link>
        <Link to="/register" className={styles.signup}>
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
