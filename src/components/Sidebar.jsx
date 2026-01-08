import styles from "../styles/Dashboard.module.css";

const Sidebar = ({ role }) => {
  return (
    <aside className={styles.sidebar}>
      <h2>Milk Connect</h2>

      {role === "customer" && (
        <>
          <p>🏠 Dashboard</p>
          <p>🥛 Milkmen by Location</p>
          <p>📅 Monthly Usage</p>
          <p>💳 Payments</p>
        </>
      )}

      {role === "milkman" && (
        <>
          <p>🏠 Dashboard</p>
          <p>📍 Service Localities</p>
          <p>🥛 Milk Products</p>
          <p>📆 Holidays</p>
        </>
      )}

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
