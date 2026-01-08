import React from "react";
import Navbar from "../components/Navbar";
import styles from "../styles/HomePage.module.css";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <>
      <Navbar />

      <div className={styles.container}>
        <section className={styles.hero}>
          <h1 className={styles.title}>Find Trusted Milkmen in Your Area</h1>
          <p className={styles.subtitle}>
            Milkman Connect helps you discover verified milkmen, switch easily, track monthly expenses, and manage a smooth milk delivery experience.
          </p>

          <Link to="/register" className={styles.startBtn}>
            Get Started
          </Link>
        </section>

        <section className={styles.features}>
          <h2>Why Use Milkman Connect?</h2>

          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>💼 Switch Milkmen Easily</h3>
              <p>View all milkmen in your locality and change service anytime.</p>
            </div>

            <div className={styles.card}>
              <h3>📊 Track Expenses</h3>
              <p>Monitor daily deliveries and monthly spending.</p>
            </div>

            <div className={styles.card}>
              <h3>🔔 Payment Reminders</h3>
              <p>Get notified when your monthly payment is due.</p>
            </div>

            <div className={styles.card}>
              <h3>⭐ Verified Service</h3>
              <p>Find trusted and reviewed milkmen recommended by your neighbors.</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
