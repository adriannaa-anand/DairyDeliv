import Sidebar from "../components/Sidebar";
import styles from "../styles/Dashboard.module.css";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className={styles.layout}>
      <Sidebar role={user.role} />

      <main className={styles.main}>
        <h1>Welcome, {user.name}</h1>

        {user.role === "customer" ? (
          <div className={styles.cardGrid}>
            <div className={styles.card}>Milk Purchased: 30L</div>
            <div className={styles.card}>Pending Amount: ₹1200</div>
            <div className={styles.card}>Payment Status</div>
          </div>
        ) : (
          <div className={styles.cardGrid}>
            <div className={styles.card}>Areas Served</div>
            <div className={styles.card}>Milk Products</div>
            <div className={styles.card}>Price / Liter</div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
