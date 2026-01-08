import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Auth.module.css";

const Register = () => {
  const [form, setForm] = useState({ role: "customer" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (res.ok) navigate("/login");
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authCard} onSubmit={submit}>
        <h2>Register</h2>

        <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <select onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="customer">Customer</option>
          <option value="milkman">Milkman</option>
        </select>

        <button>Create Account</button>
      </form>
    </div>
  );
};

export default Register;
